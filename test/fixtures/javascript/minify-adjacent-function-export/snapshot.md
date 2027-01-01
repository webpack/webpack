## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] false[20,25] ;[25,26] function[27,35] name[36,47] ([47,48] )[48,49] {[50,51] if[53,55] ([56,57] name[57,68] )[68,69] throw[70,75] name[76,81] ([81,82] string[82,90|83,89]="unused" )[90,91] ;[91,92] }[93,94] export[95,101] {[102,103] name[104,115] }[116,117] ;[117,118] export[119,125] class[126,131] name[132,139] {[140,141] name[143,146] ([146,147] )[147,148] {[149,150] if[153,155] ([156,157] name[157,168] )[168,169] name[170,175] ([175,176] )[176,177] ;[177,178] }[180,181] }[182,183] function[184,192] name[193,198] ([198,199] )[199,200] {[201,202] }[202,203] export[204,210] {[211,212] name[213,218] name[219,221] name[222,229] }[230,231] ;[231,232] function[234,242] name[243,252] ([252,253] )[253,254] {[255,256] }[256,257] comment[258,282|260,280|258,260]/* export[283,289] {[290,291] name[292,301] }[302,303] ;[303,304] function[306,314] name[315,321] ([321,322] )[322,323] {[324,325] }[325,326] export[327,333] {[334,335] name[336,342] }[343,344] ;[344,345] end=346
```

## parses: tree

```
Program[0,346] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,17] name="development"
      init: Literal[20,25] value=false raw="false"
  body[1]: FunctionDeclaration[27,94]
    id: Identifier[36,47] name="assertEqual"
    body: BlockStatement[50,94]
      body: IfStatement[53,92]
        test: Identifier[57,68] name="development"
        consequent: ThrowStatement[70,92]
          argument: CallExpression[76,91]
            callee: Identifier[76,81] name="Error"
            arguments: Literal[82,90] value="unused" raw="\"unused\""
  body[2]: ExportNamedDeclaration[95,118]
    specifiers: ExportSpecifier[104,115]
      local: Identifier[104,115] name="assertEqual"
      exported: Identifier[104,115] name="assertEqual"
  body[3]: ExportNamedDeclaration[119,183]
    declaration: ClassDeclaration[126,183]
      id: Identifier[132,139] name="Handler"
      body: ClassBody[140,183]
        body: MethodDefinition[143,181] kind="method"
          key: Identifier[143,146] name="set"
          value: FunctionExpression[146,181]
            body: BlockStatement[149,181]
              body: IfStatement[153,178]
                test: Identifier[157,168] name="development"
                consequent: ExpressionStatement[170,178]
                  expression: CallExpression[170,177]
                    callee: Identifier[170,175] name="check"
  body[4]: FunctionDeclaration[184,203]
    id: Identifier[193,198] name="alias"
    body: BlockStatement[201,203]
  body[5]: ExportNamedDeclaration[204,232]
    specifiers: ExportSpecifier[213,229]
      local: Identifier[213,218] name="alias"
      exported: Identifier[222,229] name="renamed"
  body[6]: FunctionDeclaration[234,257]
    id: Identifier[243,252] name="commented"
    body: BlockStatement[255,257]
  body[7]: ExportNamedDeclaration[283,304]
    specifiers: ExportSpecifier[292,301]
      local: Identifier[292,301] name="commented"
      exported: Identifier[292,301] name="commented"
  body[8]: FunctionDeclaration[306,326]
    id: Identifier[315,321] name="second"
    body: BlockStatement[324,326]
  body[9]: ExportNamedDeclaration[327,345]
    specifiers: ExportSpecifier[336,342]
      local: Identifier[336,342] name="second"
      exported: Identifier[336,342] name="second"
```

## prints {"mode":"beautify"}: code

```
const development = false;
function assertEqual() {
  if (development) throw Error("unused");
}
export { assertEqual };
export class Handler {
  set() {
    if (development) check();
  }
}
function alias() {}
export { alias as renamed };

function commented() {}
export { commented };

function second() {}
export { second };
```

## prints {"mode":"minify"}: code

```
const development=false;function assertEqual(){if(development)throw Error("unused")}export{assertEqual};export class Handler{set(){if(development)check()}}function alias(){}export{alias as renamed};function commented(){}export{commented};function second(){}export{second};
```

## prints {"mode":"minify","module":true,"compress":{},"mangle":true}: code

```
export function assertEqual(){}export class Handler{set(){}}function e(){}export{e as renamed};function n(){}
/*! keep this comment */
export{n as commented};export function second(){}
```

## prints {"mode":"copy"}: code

```
const development = false;
function assertEqual() {
	if (development) throw Error("unused");
}
export { assertEqual };
export class Handler {
	set() {
		if (development) check();
	}
}
function alias() {}
export { alias as renamed };

function commented() {}
/*! keep this comment */
export { commented };

function second() {}
export { second };

```
