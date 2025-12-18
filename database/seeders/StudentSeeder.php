<?php

namespace Database\Seeders;

use App\Models\Student;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StudentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create exactly 10 Students (they depend on Colleges which should already exist)
        Student::factory(10)->create();
        
        // Insert 48 additional realistic student records
        DB::table('students')->insert([
            ['student_number' => '231-00347', 'first_name' => 'Axcel Rey', 'last_name' => 'Necesito', 'email' => 'axcelreyn@gmail.com', 'college_id' => 1, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-00325', 'first_name' => 'Jan Franscine', 'last_name' => 'Herbolingo', 'email' => 'ranspaulingo@gmail.com', 'college_id' => 2, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-01293', 'first_name' => 'John Kirk', 'last_name' => 'Emboy', 'email' => 'emboyjohnkirk@gmail.com', 'college_id' => 3, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-00801', 'first_name' => 'Renalyn', 'last_name' => 'Laurente', 'email' => 'laurenterein23@gmail.com', 'college_id' => 4, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-00469', 'first_name' => 'Aj Jandrei', 'last_name' => 'Mercado', 'email' => 'ajjandreimercado@gmail.com', 'college_id' => 4, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '221-1045', 'first_name' => 'Maria', 'last_name' => 'Santos', 'email' => 'maria.santos@gmail.com', 'college_id' => 1, 'year_level' => 4, 'status' => 'Regular'],
            ['student_number' => '221-1067', 'first_name' => 'Jose', 'last_name' => 'Reyes', 'email' => 'jose.reyes@gmail.com', 'college_id' => 2, 'year_level' => 4, 'status' => 'Regular'],
            ['student_number' => '221-1089', 'first_name' => 'Ana', 'last_name' => 'Cruz', 'email' => 'ana.cruz@gmail.com', 'college_id' => 3, 'year_level' => 4, 'status' => 'Probation'],
            ['student_number' => '221-1123', 'first_name' => 'Carlos', 'last_name' => 'Villanueva', 'email' => 'carlos.villanueva@gmail.com', 'college_id' => 4, 'year_level' => 4, 'status' => 'Regular'],
            ['student_number' => '221-1156', 'first_name' => 'Rosa', 'last_name' => 'Garcia', 'email' => 'rosa.garcia@gmail.com', 'college_id' => 5, 'year_level' => 4, 'status' => 'Regular'],
            ['student_number' => '221-1178', 'first_name' => 'Miguel', 'last_name' => 'Dela Cruz', 'email' => 'miguel.delacruz@gmail.com', 'college_id' => 1, 'year_level' => 4, 'status' => 'Regular'],
            ['student_number' => '221-1234', 'first_name' => 'Liza', 'last_name' => 'Bautista', 'email' => 'liza.bautista@gmail.com', 'college_id' => 2, 'year_level' => 4, 'status' => 'Regular'],
            ['student_number' => '221-1267', 'first_name' => 'Ramon', 'last_name' => 'Aquino', 'email' => 'ramon.aquino@gmail.com', 'college_id' => 3, 'year_level' => 4, 'status' => 'Regular'],
            ['student_number' => '231-2012', 'first_name' => 'Angela', 'last_name' => 'Ramos', 'email' => 'angela.ramos@gmail.com', 'college_id' => 4, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2045', 'first_name' => 'Ricardo', 'last_name' => 'Mendoza', 'email' => 'ricardo.mendoza@gmail.com', 'college_id' => 5, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2078', 'first_name' => 'Sofia', 'last_name' => 'Torres', 'email' => 'sofia.torres@gmail.com', 'college_id' => 1, 'year_level' => 3, 'status' => 'Probation'],
            ['student_number' => '231-2134', 'first_name' => 'Eduardo', 'last_name' => 'Flores', 'email' => 'eduardo.flores@gmail.com', 'college_id' => 2, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2167', 'first_name' => 'Carmen', 'last_name' => 'Rivera', 'email' => 'carmen.rivera@gmail.com', 'college_id' => 3, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2189', 'first_name' => 'Antonio', 'last_name' => 'Gonzales', 'email' => 'antonio.gonzales@gmail.com', 'college_id' => 4, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2223', 'first_name' => 'Isabel', 'last_name' => 'Morales', 'email' => 'isabel.morales@gmail.com', 'college_id' => 5, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2256', 'first_name' => 'Fernando', 'last_name' => 'Santiago', 'email' => 'fernando.santiago@gmail.com', 'college_id' => 1, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2289', 'first_name' => 'Teresa', 'last_name' => 'Castillo', 'email' => 'teresa.castillo@gmail.com', 'college_id' => 2, 'year_level' => 3, 'status' => 'Probation'],
            ['student_number' => '231-2312', 'first_name' => 'Gabriel', 'last_name' => 'Ocampo', 'email' => 'gabriel.ocampo@gmail.com', 'college_id' => 3, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2345', 'first_name' => 'Patricia', 'last_name' => 'Salazar', 'email' => 'patricia.salazar@gmail.com', 'college_id' => 4, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '231-2378', 'first_name' => 'Manuel', 'last_name' => 'Cortez', 'email' => 'manuel.cortez@gmail.com', 'college_id' => 5, 'year_level' => 3, 'status' => 'Regular'],
            ['student_number' => '241-3012', 'first_name' => 'Diana', 'last_name' => 'Mercado', 'email' => 'diana.mercado@gmail.com', 'college_id' => 1, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3045', 'first_name' => 'Roberto', 'last_name' => 'Luna', 'email' => 'roberto.luna@gmail.com', 'college_id' => 2, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3078', 'first_name' => 'Veronica', 'last_name' => 'Padilla', 'email' => 'veronica.padilla@gmail.com', 'college_id' => 3, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3112', 'first_name' => 'Rodrigo', 'last_name' => 'Valencia', 'email' => 'rodrigo.valencia@gmail.com', 'college_id' => 4, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3145', 'first_name' => 'Beatriz', 'last_name' => 'Navarro', 'email' => 'beatriz.navarro@gmail.com', 'college_id' => 5, 'year_level' => 2, 'status' => 'Probation'],
            ['student_number' => '241-3178', 'first_name' => 'Leonardo', 'last_name' => 'Jimenez', 'email' => 'leonardo.jimenez@gmail.com', 'college_id' => 1, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3212', 'first_name' => 'Cristina', 'last_name' => 'Herrera', 'email' => 'cristina.herrera@gmail.com', 'college_id' => 2, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3245', 'first_name' => 'Alejandro', 'last_name' => 'Medina', 'email' => 'alejandro.medina@gmail.com', 'college_id' => 3, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3278', 'first_name' => 'Gloria', 'last_name' => 'Romero', 'email' => 'gloria.romero@gmail.com', 'college_id' => 4, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3312', 'first_name' => 'Francisco', 'last_name' => 'Aguilar', 'email' => 'francisco.aguilar@gmail.com', 'college_id' => 5, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3345', 'first_name' => 'Melissa', 'last_name' => 'Vargas', 'email' => 'melissa.vargas@gmail.com', 'college_id' => 1, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3378', 'first_name' => 'Enrique', 'last_name' => 'Robles', 'email' => 'enrique.robles@gmail.com', 'college_id' => 2, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '241-3412', 'first_name' => 'Lorena', 'last_name' => 'Gutierrez', 'email' => 'lorena.gutierrez@gmail.com', 'college_id' => 3, 'year_level' => 2, 'status' => 'Probation'],
            ['student_number' => '241-3445', 'first_name' => 'Andres', 'last_name' => 'Fernandez', 'email' => 'andres.fernandez@gmail.com', 'college_id' => 4, 'year_level' => 2, 'status' => 'Regular'],
            ['student_number' => '251-4012', 'first_name' => 'Stephanie', 'last_name' => 'Diaz', 'email' => 'stephanie.diaz@gmail.com', 'college_id' => 5, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4045', 'first_name' => 'Victor', 'last_name' => 'Valdez', 'email' => 'victor.valdez@gmail.com', 'college_id' => 1, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4078', 'first_name' => 'Nicole', 'last_name' => 'Castro', 'email' => 'nicole.castro@gmail.com', 'college_id' => 2, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4112', 'first_name' => 'Daniel', 'last_name' => 'Ortega', 'email' => 'daniel.ortega@gmail.com', 'college_id' => 3, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4145', 'first_name' => 'Jasmine', 'last_name' => 'Espinosa', 'email' => 'jasmine.espinosa@gmail.com', 'college_id' => 4, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4178', 'first_name' => 'Christian', 'last_name' => 'Perez', 'email' => 'christian.perez@gmail.com', 'college_id' => 5, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4212', 'first_name' => 'Angelica', 'last_name' => 'Domingo', 'email' => 'angelica.domingo@gmail.com', 'college_id' => 1, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4245', 'first_name' => 'Rafael', 'last_name' => 'Lopez', 'email' => 'rafael.lopez@gmail.com', 'college_id' => 2, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4278', 'first_name' => 'Michelle', 'last_name' => 'Alvarez', 'email' => 'michelle.alvarez@gmail.com', 'college_id' => 3, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4312', 'first_name' => 'Paolo', 'last_name' => 'Sanchez', 'email' => 'paolo.sanchez@gmail.com', 'college_id' => 4, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4345', 'first_name' => 'Kimberly', 'last_name' => 'Nunez', 'email' => 'kimberly.nunez@gmail.com', 'college_id' => 5, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4378', 'first_name' => 'Marco', 'last_name' => 'Cabrera', 'email' => 'marco.cabrera@gmail.com', 'college_id' => 1, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4412', 'first_name' => 'Catherine', 'last_name' => 'Miranda', 'email' => 'catherine.miranda@gmail.com', 'college_id' => 2, 'year_level' => 1, 'status' => 'Regular'],
            ['student_number' => '251-4445', 'first_name' => 'Joshua', 'last_name' => 'Dela Rosa', 'email' => 'joshua.delarosa@gmail.com', 'college_id' => 3, 'year_level' => 1, 'status' => 'Regular'],
        ]);
    }
}
