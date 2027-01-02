## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] ...[13,16] name[16,22] )[22,23] =>[24,26] name[27,34] .[34,35] name[35,38] ([38,39] ...[39,42] name[42,48] )[48,49] ;[49,50] const[51,56] name[57,60] =[61,62] name[63,67] =>[68,70] {[71,72] name[74,77] ([77,78] string[78,83|79,82]="run" ,[83,84] name[85,89] )[89,90] ;[90,91] return[93,99] name[100,104] ;[104,105] }[106,107] ;[107,108] {[110,111] class[113,118] name[119,125] {[126,127] name[130,136] name[137,140] ([140,141] name[141,142] )[142,143] {[144,145] name[149,155] .[155,156] name[156,161] =[162,163] name[164,165] ;[165,166] }[169,170] name[173,179] name[180,185] =[186,187] name[188,191] ([191,192] string[192,200|193,199]="static" )[200,201] ;[201,202] }[204,205] class[207,212] name[213,218] {[219,220] name[223,226] ([226,227] name[227,228] )[228,229] {[230,231] name[235,240] .[240,241] name[241,246] =[247,248] name[249,250] ;[250,251] }[254,255] [[258,259] name[259,262] ([262,263] string[263,268|264,267]="key" )[268,269] ][269,270] ([270,271] )[271,272] {[273,274] }[274,275] }[277,278] class[280,285] name[286,294] {[295,296] name[299,305] name[306,310] ([310,311] )[311,312] {[313,314] return[318,324] name[325,333] ;[333,334] }[337,338] name[341,347] name[348,353] =[354,355] ([356,357] )[357,358] =>[359,361] name[362,370] ;[370,371] name[374,380] name[381,386] =[387,388] name[389,392] ([392,393] string[393,403|394,402]="returned" )[403,404] ;[404,405] }[407,408] }[409,410] comment[412,472|414,472|412,414]// {[473,474] class[476,481] name[482,488] {[489,490] name[493,499] name[500,503] ([503,504] name[504,505] )[505,506] {[507,508] name[512,518] .[518,519] name[519,524] =[525,526] name[527,528] ;[528,529] }[532,533] name[536,542] name[543,548] =[549,550] name[551,554] ([554,555] typeof[555,561] name[562,568] )[568,569] ;[569,570] }[572,573] class[575,580] name[581,588] extends[589,596] ([597,598] name[598,601] ([601,602] string[602,612|603,611]="heritage" )[612,613] ,[613,614] name[615,621] )[621,622] {[623,624] name[627,633] name[634,637] ([637,638] name[638,639] )[639,640] {[641,642] name[646,653] .[653,654] name[654,659] =[660,661] name[662,663] ;[663,664] }[667,668] }[670,671] class[673,678] name[679,683] {[684,685] name[688,694] name[695,700] =[701,702] name[703,706] ([706,707] string[707,713|708,712]="read" )[713,714] ;[714,715] }[717,718] name[720,723] ([723,724] typeof[724,730] name[731,735] )[735,736] ;[736,737] }[738,739] end=740
```

## parses: tree

```
Program[0,740] sourceType="module"
  body[0]: VariableDeclaration[0,50] kind="const"
    declarations: VariableDeclarator[6,49]
      id: Identifier[6,9] name="log"
      init: ArrowFunctionExpression[12,49] expression
        params: RestElement[13,22]
          argument: Identifier[16,22] name="values"
        body: CallExpression[27,49]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments: SpreadElement[39,48]
            argument: Identifier[42,48] name="values"
  body[1]: VariableDeclaration[51,108] kind="const"
    declarations: VariableDeclarator[57,107]
      id: Identifier[57,60] name="run"
      init: ArrowFunctionExpression[63,107]
        params: Identifier[63,67] name="name"
        body: BlockStatement[71,107]
          body[0]: ExpressionStatement[74,91]
            expression: CallExpression[74,90]
              callee: Identifier[74,77] name="log"
              arguments[0]: Literal[78,83] value="run" raw="\"run\""
              arguments[1]: Identifier[85,89] name="name"
          body[1]: ReturnStatement[93,105]
            argument: Identifier[100,104] name="name"
  body[2]: BlockStatement[110,410]
    body[0]: ClassDeclaration[113,205]
      id: Identifier[119,125] name="Cached"
      body: ClassBody[126,205]
        body[0]: MethodDefinition[130,170] static kind="method"
          key: Identifier[137,140] name="set"
          value: FunctionExpression[140,170]
            params: Identifier[141,142] name="x"
            body: BlockStatement[144,170]
              body: ExpressionStatement[149,166]
                expression: AssignmentExpression[149,165] operator="="
                  left: MemberExpression[149,161]
                    object: Identifier[149,155] name="Cached"
                    property: Identifier[156,161] name="value"
                  right: Identifier[164,165] name="x"
        body[1]: PropertyDefinition[173,202] static
          key: Identifier[180,185] name="cache"
          value: CallExpression[188,201]
            callee: Identifier[188,191] name="run"
            arguments: Literal[192,200] value="static" raw="\"static\""
    body[1]: ClassDeclaration[207,278]
      id: Identifier[213,218] name="Keyed"
      body: ClassBody[219,278]
        body[0]: MethodDefinition[223,255] kind="method"
          key: Identifier[223,226] name="set"
          value: FunctionExpression[226,255]
            params: Identifier[227,228] name="x"
            body: BlockStatement[230,255]
              body: ExpressionStatement[235,251]
                expression: AssignmentExpression[235,250] operator="="
                  left: MemberExpression[235,246]
                    object: Identifier[235,240] name="Keyed"
                    property: Identifier[241,246] name="value"
                  right: Identifier[249,250] name="x"
        body[1]: MethodDefinition[258,275] computed kind="method"
          key: CallExpression[259,269]
            callee: Identifier[259,262] name="run"
            arguments: Literal[263,268] value="key" raw="\"key\""
          value: FunctionExpression[270,275]
            body: BlockStatement[273,275]
    body[2]: ClassDeclaration[280,408]
      id: Identifier[286,294] name="Returned"
      body: ClassBody[295,408]
        body[0]: MethodDefinition[299,338] static kind="method"
          key: Identifier[306,310] name="self"
          value: FunctionExpression[310,338]
            body: BlockStatement[313,338]
              body: ReturnStatement[318,334]
                argument: Identifier[325,333] name="Returned"
        body[1]: PropertyDefinition[341,371] static
          key: Identifier[348,353] name="arrow"
          value: ArrowFunctionExpression[356,370] expression
            body: Identifier[362,370] name="Returned"
        body[2]: PropertyDefinition[374,405] static
          key: Identifier[381,386] name="cache"
          value: CallExpression[389,404]
            callee: Identifier[389,392] name="run"
            arguments: Literal[393,403] value="returned" raw="\"returned\""
  body[3]: BlockStatement[473,739]
    body[0]: ClassDeclaration[476,573]
      id: Identifier[482,488] name="Passed"
      body: ClassBody[489,573]
        body[0]: MethodDefinition[493,533] static kind="method"
          key: Identifier[500,503] name="set"
          value: FunctionExpression[503,533]
            params: Identifier[504,505] name="x"
            body: BlockStatement[507,533]
              body: ExpressionStatement[512,529]
                expression: AssignmentExpression[512,528] operator="="
                  left: MemberExpression[512,524]
                    object: Identifier[512,518] name="Passed"
                    property: Identifier[519,524] name="value"
                  right: Identifier[527,528] name="x"
        body[1]: PropertyDefinition[536,570] static
          key: Identifier[543,548] name="cache"
          value: CallExpression[551,569]
            callee: Identifier[551,554] name="log"
            arguments: UnaryExpression[555,568] prefix operator="typeof"
              argument: Identifier[562,568] name="Passed"
    body[1]: ClassDeclaration[575,671]
      id: Identifier[581,588] name="Derived"
      superClass: SequenceExpression[598,621]
        expressions[0]: CallExpression[598,613]
          callee: Identifier[598,601] name="run"
          arguments: Literal[602,612] value="heritage" raw="\"heritage\""
        expressions[1]: Identifier[615,621] name="Object"
      body: ClassBody[623,671]
        body: MethodDefinition[627,668] static kind="method"
          key: Identifier[634,637] name="set"
          value: FunctionExpression[637,668]
            params: Identifier[638,639] name="x"
            body: BlockStatement[641,668]
              body: ExpressionStatement[646,664]
                expression: AssignmentExpression[646,663] operator="="
                  left: MemberExpression[646,659]
                    object: Identifier[646,653] name="Derived"
                    property: Identifier[654,659] name="value"
                  right: Identifier[662,663] name="x"
    body[2]: ClassDeclaration[673,718]
      id: Identifier[679,683] name="Read"
      body: ClassBody[684,718]
        body: PropertyDefinition[688,715] static
          key: Identifier[695,700] name="cache"
          value: CallExpression[703,714]
            callee: Identifier[703,706] name="run"
            arguments: Literal[707,713] value="read" raw="\"read\""
    body[3]: ExpressionStatement[720,737]
      expression: CallExpression[720,736]
        callee: Identifier[720,723] name="log"
        arguments: UnaryExpression[724,735] prefix operator="typeof"
          argument: Identifier[731,735] name="Read"
```

## prints {"mode":"beautify"}: code

```
const log = (...values) => console.log(...values);
const run = (name) => {
  log("run", name);
  return name;
};

{
  class Cached {
    static set(x) {
      Cached.value = x;
    }
    static cache=run("static");
  }
  class Keyed {
    set(x) {
      Keyed.value = x;
    }
    [run("key")]() {}
  }
  class Returned {
    static self() {
      return Returned;
    }
    static arrow=() => Returned;
    static cache=run("returned");
  }
}
{
  class Passed {
    static set(x) {
      Passed.value = x;
    }
    static cache=log(typeof Passed);
  }
  class Derived extends(run("heritage"), Object){
    static set(x) {
      Derived.value = x;
    }
  }
  class Read {
    static cache=run("read");
  }
  log(typeof Read);
}
```

## prints {"mode":"minify"}: code

```
const log=(...values)=>console.log(...values);const run=name=>{log("run",name);return name};{class Cached{static set(x){Cached.value=x}static cache=run("static")}class Keyed{set(x){Keyed.value=x}[run("key")](){}}class Returned{static self(){return Returned}static arrow=()=>Returned;static cache=run("returned")}}{class Passed{static set(x){Passed.value=x}static cache=log(typeof Passed)}class Derived extends(run("heritage"),Object){static set(x){Derived.value=x}}class Read{static cache=run("read")}log(typeof Read)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=(...values)=>console.log(...values),run=name=>(log("run",name),name);{run("static"),run("key");class Returned{static self(){return Returned}static arrow=()=>Returned;static cache=run("returned")}}{class Passed{static set(x){Passed.value=x}static cache=log(typeof Passed)}run("heritage"),run("read"),log("function")}
```

## prints {"mode":"minify","ecma":2022,"compress":{"passes":2},"mangle":true}: code

```
const log=(...t)=>console.log(...t),run=t=>(log(`run`,t),t);{run(`static`),run(`key`);class c{static self(){return c}static arrow=()=>c;static cache=run(`returned`)}}{class t{static set(s){t.value=s}static cache=log(typeof t)}run(`heritage`),run(`read`),log(`function`)}
```

## prints {"mode":"copy"}: code

```
const log = (...values) => console.log(...values);
const run = name => {
	log("run", name);
	return name;
};

{
	class Cached {
		static set(x) {
			Cached.value = x;
		}
		static cache = run("static");
	}
	class Keyed {
		set(x) {
			Keyed.value = x;
		}
		[run("key")]() {}
	}
	class Returned {
		static self() {
			return Returned;
		}
		static arrow = () => Returned;
		static cache = run("returned");
	}
}

// What a class runs may reach the class itself: these stay.
{
	class Passed {
		static set(x) {
			Passed.value = x;
		}
		static cache = log(typeof Passed);
	}
	class Derived extends (run("heritage"), Object) {
		static set(x) {
			Derived.value = x;
		}
	}
	class Read {
		static cache = run("read");
	}
	log(typeof Read);
}

```
