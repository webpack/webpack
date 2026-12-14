## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] string[12,18|13,17]="FAIL" ;[18,19] class[20,25] name[26,30] {[31,32] name[34,40] name[41,46] =[47,48] ([49,50] name[50,55] =[56,57] string[58,64|59,63]="PASS" )[64,65] ;[65,66] }[67,68] name[69,76] .[76,77] name[77,80] ([80,81] name[81,86] )[86,87] ;[87,88] class[90,95] name[96,103] {[104,105] }[105,106] class[107,112] name[113,117] {[118,119] }[119,120] class[121,126] name[127,134] extends[135,142] name[143,147] {[148,149] name[151,157] name[158,163] =[164,165] new[166,169] name[170,177] ([177,178] )[178,179] ;[179,180] }[181,182] {[184,185] class[187,192] name[193,198] {[199,200] }[200,201] class[203,208] name[209,214] extends[215,222] name[223,227] {[228,229] name[232,238] name[239,244] =[245,246] new[247,250] name[251,256] ([256,257] )[257,258] ;[258,259] }[261,262] }[263,264] name[266,269] name[270,275] =[276,277] num[278,279] ;[279,280] class[281,286] name[287,294] extends[295,302] name[303,307] {[308,309] name[311,317] name[318,323] =[324,325] ([326,327] ([327,328] )[328,329] =>[330,332] {[333,334] name[337,342] ++/--[342,344] ;[344,345] }[347,348] )[348,349] ([349,350] )[350,351] ;[351,352] }[353,354] name[355,362] .[362,363] name[363,366] ([366,367] name[367,372] )[372,373] ;[373,374] class[376,381] name[382,386] {[387,388] name[390,401] ([401,402] )[402,403] {[404,405] name[408,415] .[415,416] name[416,419] ([419,420] string[420,433|421,432]="constructed" )[433,434] ;[434,435] }[437,438] }[439,440] new[441,444] name[445,449] ([449,450] )[450,451] ;[451,452] class[454,459] name[460,465] {[466,467] name[469,474] =[475,476] name[477,484] .[484,485] name[485,488] ([488,489] string[489,496|490,495]="field" )[496,497] ;[497,498] }[499,500] new[501,504] name[505,510] ([510,511] )[511,512] ;[512,513] function[515,523] name[524,529] ([529,530] )[530,531] {[532,533] return[535,541] new[542,545] name[546,550] ([550,551] )[551,552] ;[552,553] }[554,555] try[556,559] {[560,561] name[563,568] ([568,569] )[569,570] ;[570,571] }[572,573] catch[574,579] ([580,581] name[581,586] )[586,587] {[588,589] name[591,598] .[598,599] name[599,602] ([602,603] name[603,608] .[608,609] name[609,613] )[613,614] ;[614,615] }[616,617] class[618,623] name[624,628] {[629,630] }[630,631] name[632,639] .[639,640] name[640,643] ([643,644] typeof[644,650] name[651,656] ([656,657] )[657,658] )[658,659] ;[659,660] class[662,667] name[668,673] {[674,675] }[675,676] name[677,682] =[683,684] function[685,693] ([694,695] )[695,696] {[697,698] name[700,707] .[707,708] name[708,711] ([711,712] string[712,719|713,718]="reset" )[719,720] ;[720,721] }[722,723] ;[723,724] new[725,728] name[729,734] ([734,735] )[735,736] ;[736,737] class[739,744] name[745,753] extends[754,761] name[762,766] {[767,768] name[770,776] name[777,782] =[783,784] ([785,786] ([786,787] )[787,788] =>[789,791] name[792,799] .[799,800] name[800,803] ([803,804] typeof[804,810] this[811,815] )[815,816] )[816,817] ([817,818] )[818,819] ;[819,820] }[821,822] end=823
```

## parses: tree

```
Program[0,823] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="let"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,9] name="state"
      init: Literal[12,18] value="FAIL" raw="\"FAIL\""
  body[1]: ClassDeclaration[20,68]
    id: Identifier[26,30] name="Sets"
    body: ClassBody[31,68]
      body: PropertyDefinition[34,66] static
        key: Identifier[41,46] name="value"
        value: AssignmentExpression[50,64] operator="="
          left: Identifier[50,55] name="state"
          right: Literal[58,64] value="PASS" raw="\"PASS\""
  body[2]: ExpressionStatement[69,88]
    expression: CallExpression[69,87]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments: Identifier[81,86] name="state"
  body[3]: ClassDeclaration[90,106]
    id: Identifier[96,103] name="Related"
    body: ClassBody[104,106]
  body[4]: ClassDeclaration[107,120]
    id: Identifier[113,117] name="Base"
    body: ClassBody[118,120]
  body[5]: ClassDeclaration[121,182]
    id: Identifier[127,134] name="Derived"
    superClass: Identifier[143,147] name="Base"
    body: ClassBody[148,182]
      body: PropertyDefinition[151,180] static
        key: Identifier[158,163] name="field"
        value: NewExpression[166,179]
          callee: Identifier[170,177] name="Related"
  body[6]: BlockStatement[184,264]
    body[0]: ClassDeclaration[187,201]
      id: Identifier[193,198] name="Inner"
      body: ClassBody[199,201]
    body[1]: ClassDeclaration[203,262]
      id: Identifier[209,214] name="Outer"
      superClass: Identifier[223,227] name="Base"
      body: ClassBody[228,262]
        body: PropertyDefinition[232,259] static
          key: Identifier[239,244] name="field"
          value: NewExpression[247,258]
            callee: Identifier[251,256] name="Inner"
  body[7]: VariableDeclaration[266,280] kind="let"
    declarations: VariableDeclarator[270,279]
      id: Identifier[270,275] name="count"
      init: Literal[278,279] value=0 raw="0"
  body[8]: ClassDeclaration[281,354]
    id: Identifier[287,294] name="Counted"
    superClass: Identifier[303,307] name="Base"
    body: ClassBody[308,354]
      body: PropertyDefinition[311,352] static
        key: Identifier[318,323] name="value"
        value: CallExpression[326,351]
          callee: ArrowFunctionExpression[327,348]
            body: BlockStatement[333,348]
              body: ExpressionStatement[337,345]
                expression: UpdateExpression[337,344] operator="++"
                  argument: Identifier[337,342] name="count"
  body[9]: ExpressionStatement[355,374]
    expression: CallExpression[355,373]
      callee: MemberExpression[355,366]
        object: Identifier[355,362] name="console"
        property: Identifier[363,366] name="log"
      arguments: Identifier[367,372] name="count"
  body[10]: ClassDeclaration[376,440]
    id: Identifier[382,386] name="Logs"
    body: ClassBody[387,440]
      body: MethodDefinition[390,438] kind="constructor"
        key: Identifier[390,401] name="constructor"
        value: FunctionExpression[401,438]
          body: BlockStatement[404,438]
            body: ExpressionStatement[408,435]
              expression: CallExpression[408,434]
                callee: MemberExpression[408,419]
                  object: Identifier[408,415] name="console"
                  property: Identifier[416,419] name="log"
                arguments: Literal[420,433] value="constructed" raw="\"constructed\""
  body[11]: ExpressionStatement[441,452]
    expression: NewExpression[441,451]
      callee: Identifier[445,449] name="Logs"
  body[12]: ClassDeclaration[454,500]
    id: Identifier[460,465] name="Field"
    body: ClassBody[466,500]
      body: PropertyDefinition[469,498]
        key: Identifier[469,474] name="value"
        value: CallExpression[477,497]
          callee: MemberExpression[477,488]
            object: Identifier[477,484] name="console"
            property: Identifier[485,488] name="log"
          arguments: Literal[489,496] value="field" raw="\"field\""
  body[13]: ExpressionStatement[501,513]
    expression: NewExpression[501,512]
      callee: Identifier[505,510] name="Field"
  body[14]: FunctionDeclaration[515,555]
    id: Identifier[524,529] name="early"
    body: BlockStatement[532,555]
      body: ReturnStatement[535,553]
        argument: NewExpression[542,552]
          callee: Identifier[546,550] name="Late"
  body[15]: TryStatement[556,617]
    block: BlockStatement[560,573]
      body: ExpressionStatement[563,571]
        expression: CallExpression[563,570]
          callee: Identifier[563,568] name="early"
    handler: CatchClause[574,617]
      param: Identifier[581,586] name="error"
      body: BlockStatement[588,617]
        body: ExpressionStatement[591,615]
          expression: CallExpression[591,614]
            callee: MemberExpression[591,602]
              object: Identifier[591,598] name="console"
              property: Identifier[599,602] name="log"
            arguments: MemberExpression[603,613]
              object: Identifier[603,608] name="error"
              property: Identifier[609,613] name="name"
  body[16]: ClassDeclaration[618,631]
    id: Identifier[624,628] name="Late"
    body: ClassBody[629,631]
  body[17]: ExpressionStatement[632,660]
    expression: CallExpression[632,659]
      callee: MemberExpression[632,643]
        object: Identifier[632,639] name="console"
        property: Identifier[640,643] name="log"
      arguments: UnaryExpression[644,658] prefix operator="typeof"
        argument: CallExpression[651,658]
          callee: Identifier[651,656] name="early"
  body[18]: ClassDeclaration[662,676]
    id: Identifier[668,673] name="Reset"
    body: ClassBody[674,676]
  body[19]: ExpressionStatement[677,724]
    expression: AssignmentExpression[677,723] operator="="
      left: Identifier[677,682] name="Reset"
      right: FunctionExpression[685,723]
        body: BlockStatement[697,723]
          body: ExpressionStatement[700,721]
            expression: CallExpression[700,720]
              callee: MemberExpression[700,711]
                object: Identifier[700,707] name="console"
                property: Identifier[708,711] name="log"
              arguments: Literal[712,719] value="reset" raw="\"reset\""
  body[20]: ExpressionStatement[725,737]
    expression: NewExpression[725,736]
      callee: Identifier[729,734] name="Reset"
  body[21]: ClassDeclaration[739,822]
    id: Identifier[745,753] name="UsesThis"
    superClass: Identifier[762,766] name="Base"
    body: ClassBody[767,822]
      body: PropertyDefinition[770,820] static
        key: Identifier[777,782] name="value"
        value: CallExpression[785,819]
          callee: ArrowFunctionExpression[786,816] expression
            body: CallExpression[792,816]
              callee: MemberExpression[792,803]
                object: Identifier[792,799] name="console"
                property: Identifier[800,803] name="log"
              arguments: UnaryExpression[804,815] prefix operator="typeof"
                argument: ThisExpression[811,815]
```

## prints {"mode":"beautify"}: code

```
let state = "FAIL";
class Sets {
  static value=state = "PASS";
}
console.log(state);
class Related {}
class Base {}
class Derived extends Base {
  static field=new Related;
}
{
  class Inner {}
  class Outer extends Base {
    static field=new Inner;
  }
}
let count = 0;
class Counted extends Base {
  static value=(
    () => {
      count++;
    }
  )();
}
console.log(count);
class Logs {
  constructor() {
    console.log("constructed");
  }
}
new Logs;
class Field {
  value=console.log("field");
}
new Field;
function early() {
  return new Late;
}
try {
  early();
} catch (error) {
  console.log(error.name);
}
class Late {}
console.log(typeof early());
class Reset {}
Reset =
  function() {
    console.log("reset");
  };
new Reset;
class UsesThis extends Base {
  static value=(() => console.log(typeof this))();
}
```

## prints {"mode":"minify"}: code

```
let state="FAIL";class Sets{static value=state="PASS"}console.log(state);class Related{}class Base{}class Derived extends Base{static field=new Related}{class Inner{}class Outer extends Base{static field=new Inner}}let count=0;class Counted extends Base{static value=(()=>{count++})()}console.log(count);class Logs{constructor(){console.log("constructed")}}new Logs;class Field{value=console.log("field")}new Field;function early(){return new Late}try{early()}catch(error){console.log(error.name)}class Late{}console.log(typeof early());class Reset{}Reset=function(){console.log("reset")};new Reset;class UsesThis extends Base{static value=(()=>console.log(typeof this))()}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let state="FAIL";state="PASS",console.log(state);class Related{}class Base{}class Derived extends Base{static field=new Related}{class Inner{}class Outer extends Base{static field=new Inner}}let count=0;class Counted extends Base{static value=(()=>{count++})()}console.log(count),new class{constructor(){console.log("constructed")}},new class{value=console.log("field")};function early(){return new Late}try{early()}catch(error){console.log(error.name)}class Late{}console.log(typeof early());class Reset{}new(Reset=function(){console.log("reset")});class UsesThis extends Base{static value=console.log(typeof this)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let state="FAIL";class Sets{static value=state="PASS"}console.log(state);class Related{}class Base{}class Derived extends Base{static field=new Related}{class Inner{}class Outer extends Base{static field=new Inner}}let count=0;class Counted extends Base{static value=(()=>{count++})()}console.log(count);class Logs{constructor(){console.log("constructed")}}new Logs;class Field{value=console.log("field")}new Field;function early(){return new Late}try{early()}catch(error){console.log(error.name)}class Late{}console.log(typeof early());class Reset{}new(Reset=function(){console.log("reset")});class UsesThis extends Base{static value=console.log(typeof this)}
```

## prints {"mode":"minify","compress":{"module":true},"module":true,"mangle":false}: code

```
let state="FAIL";state="PASS",console.log(state);class Related{}class Base{}class Derived extends Base{static field=new Related}{class Inner{}class Outer extends Base{static field=new Inner}}let count=0;class Counted extends Base{static value=(()=>{count++})()}console.log(count),new class{constructor(){console.log("constructed")}},new class{value=console.log("field")};function early(){return new Late}try{early()}catch(error){console.log(error.name)}class Late{}console.log(typeof early());class Reset{}new(Reset=function(){console.log("reset")});class UsesThis extends Base{static value=console.log(typeof this)}
```

## prints {"mode":"copy"}: code

```
let state = "FAIL";
class Sets {
	static value = (state = "PASS");
}
console.log(state);

class Related {}
class Base {}
class Derived extends Base {
	static field = new Related();
}

{
	class Inner {}
	class Outer extends Base {
		static field = new Inner();
	}
}

let count = 0;
class Counted extends Base {
	static value = (() => {
		count++;
	})();
}
console.log(count);

class Logs {
	constructor() {
		console.log("constructed");
	}
}
new Logs();

class Field {
	value = console.log("field");
}
new Field();

function early() {
	return new Late();
}
try {
	early();
} catch (error) {
	console.log(error.name);
}
class Late {}
console.log(typeof early());

class Reset {}
Reset = function () {
	console.log("reset");
};
new Reset();

class UsesThis extends Base {
	static value = (() => console.log(typeof this))();
}

```
