import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "time_slots" ALTER COLUMN "places" SET DEFAULT 1;
  ALTER TABLE "clinics" DROP COLUMN "day";
  ALTER TABLE "clinics" DROP COLUMN "start_time";
  ALTER TABLE "clinics" DROP COLUMN "end_time";
  DROP TYPE "public"."enum_clinics_day";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_clinics_day" AS ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');
  ALTER TABLE "time_slots" ALTER COLUMN "places" SET DEFAULT 2;
  ALTER TABLE "clinics" ADD COLUMN "day" "enum_clinics_day" NOT NULL;
  ALTER TABLE "clinics" ADD COLUMN "start_time" varchar NOT NULL;
  ALTER TABLE "clinics" ADD COLUMN "end_time" varchar NOT NULL;`)
}
