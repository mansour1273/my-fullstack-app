"""update insurance enums with safe conversion"""

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = 'update_insurance_enum'
down_revision = None
branch_labels = None
depends_on = None

def upgrade():
    # اصلاح داده‌های موجود که با enum جدید همخوانی ندارند
    op.execute("""
        UPDATE patients
        SET insurance_basic = 'ندارد'
        WHERE insurance_basic NOT IN ('تامین اجتماعی', 'سلامت', 'نیروهای مسلح', 'ندارد');
    """)

    # ایجاد enum جدید در PostgreSQL
    op.execute("CREATE TYPE insurancebasicenum AS ENUM ('تامین اجتماعی', 'سلامت', 'نیروهای مسلح', 'ندارد');")

    # تغییر نوع ستون به enum جدید
    op.execute("""
        ALTER TABLE patients
        ALTER COLUMN insurance_basic
        TYPE insurancebasicenum
        USING insurance_basic::text::insurancebasicenum;
    """)

    # enum تکمیلی (اگر لازم باشه هم همین روش)
    op.execute("""
        CREATE TYPE insurancecomplementaryenum AS ENUM 
        ('کوثر','ایران','البرز','میهن','معلم','ما','رازی','نوین','آسیا','کارآفرین','دانا');
    """)
    op.execute("""
        ALTER TABLE patients
        ALTER COLUMN insurance_complementary
        TYPE insurancecomplementaryenum
        USING insurance_complementary::text::insurancecomplementaryenum;
    """)

def downgrade():
    # برگرداندن نوع ستون به text قبل از downgrade
    op.execute("ALTER TABLE patients ALTER COLUMN insurance_basic TYPE TEXT;")
    op.execute("DROP TYPE IF EXISTS insurancebasicenum;")

    op.execute("ALTER TABLE patients ALTER COLUMN insurance_complementary TYPE TEXT;")
    op.execute("DROP TYPE IF EXISTS insurancecomplementaryenum;")
