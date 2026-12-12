## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,20|13,19]="global" ;[20,21] function[22,30] name[31,35] ([35,36] )[36,37] {[38,39] var[41,44] name[45,50] =[51,52] string[53,60|54,59]="local" ;[60,61] return[63,69] [[70,71] ([71,72] num[72,73] ,[73,74] name[75,79] )[79,80] ?.[80,82] ([82,83] string[83,90|84,89]="scope" )[90,91] ,[91,92] ([93,94] num[94,95] ,[95,96] name[97,101] )[101,102] ([102,103] string[103,110|104,109]="scope" )[110,111] ,[111,112] name[113,117] ([117,118] string[118,125|119,124]="scope" )[125,126] ][126,127] ;[127,128] }[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,147] ([147,148] )[148,149] .[149,150] name[150,154] ([154,155] )[155,156] )[156,157] ;[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,9] name="scope"
      init: Literal[12,20] value="global" raw="\"global\""
  body[1]: FunctionDeclaration[22,130]
    id: Identifier[31,35] name="read"
    body: BlockStatement[38,130]
      body[0]: VariableDeclaration[41,61] kind="var"
        declarations: VariableDeclarator[45,60]
          id: Identifier[45,50] name="scope"
          init: Literal[53,60] value="local" raw="\"local\""
      body[1]: ReturnStatement[63,128]
        argument: ArrayExpression[70,127]
          elements[0]: ChainExpression[71,91]
            expression: CallExpression[71,91] optional
              callee: SequenceExpression[72,79]
                expressions[0]: Literal[72,73] value=0 raw="0"
                expressions[1]: Identifier[75,79] name="eval"
              arguments: Literal[83,90] value="scope" raw="\"scope\""
          elements[1]: CallExpression[93,111]
            callee: SequenceExpression[94,101]
              expressions[0]: Literal[94,95] value=0 raw="0"
              expressions[1]: Identifier[97,101] name="eval"
            arguments: Literal[103,110] value="scope" raw="\"scope\""
          elements[2]: CallExpression[113,126]
            callee: Identifier[113,117] name="eval"
            arguments: Literal[118,125] value="scope" raw="\"scope\""
  body[2]: ExpressionStatement[131,158]
    expression: CallExpression[131,157]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments: CallExpression[143,156]
        callee: MemberExpression[143,154]
          object: CallExpression[143,149]
            callee: Identifier[143,147] name="read"
          property: Identifier[150,154] name="join"
```

## prints {"mode":"beautify"}: code

```
var scope = "global";
function read() {
  var scope = "local";
  return [(0, eval)?.("scope"), (0, eval)("scope"), eval("scope")];
}
console.log(read().join());
```

## prints {"mode":"minify"}: code

```
var scope="global";function read(){var scope="local";return[(0,eval)?.("scope"),(0,eval)("scope"),eval("scope")]}console.log(read().join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var scope="global";function read(){var scope="local";return[eval?.("scope"),(0,eval)("scope"),eval("scope")]}console.log(read().join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var scope=`global`;function read(){var scope=`local`;return[eval?.(`scope`),(0,eval)(`scope`),eval(`scope`)]}console.log(read().join());
```

## prints {"mode":"copy"}: code

```
var scope = "global";
function read() {
	var scope = "local";
	return [(0, eval)?.("scope"), (0, eval)("scope"), eval("scope")];
}
console.log(read().join());

```
