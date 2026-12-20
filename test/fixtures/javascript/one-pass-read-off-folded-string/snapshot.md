## tokenizes: tokens

```
comment[0,61|2,61|0,2]// var[62,65] name[66,71] =[72,73] string[74,79|75,78]="a,b" .[79,80] name[80,85] ([85,86] string[86,89|87,88]="," )[89,90] [[90,91] num[91,92] ][92,93] .[93,94] name[94,100] ;[100,101] var[102,105] name[106,115] =[116,117] string[118,123|119,122]="abc" [[123,124] num[124,125] ][125,126] .[126,127] name[127,133] ;[133,134] var[135,138] name[139,145] =[146,147] string[148,153|149,152]="abc" [[153,154] num[154,155] ][155,156] [[156,157] num[157,158] ][158,159] ;[159,160] var[161,164] name[165,171] =[172,173] [[174,175] [[175,176] string[176,180|177,179]="ab" ][180,181] ][181,182] [[182,183] num[183,184] ][184,185] [[185,186] num[186,187] ][187,188] .[188,189] name[189,195] ;[195,196] comment[197,225|199,225|197,199]// function[226,234] name[235,239] ([239,240] name[240,246] )[246,247] {[248,249] return[251,257] name[258,264] .[264,265] name[265,269] .[269,270] name[270,276] ;[276,277] }[278,279] name[280,287] .[287,288] name[288,291] ([291,292] name[292,297] ,[297,298] name[299,308] ,[308,309] name[310,316] ,[316,317] name[318,324] ,[324,325] name[326,330] ([330,331] {[331,332] name[333,337] :[337,338] string[339,344|340,343]="xyz" }[345,346] )[346,347] )[347,348] ;[348,349] end=350
```

## parses: tree

```
Program[0,350] sourceType="module"
  body[0]: VariableDeclaration[62,101] kind="var"
    declarations: VariableDeclarator[66,100]
      id: Identifier[66,71] name="split"
      init: MemberExpression[74,100]
        object: MemberExpression[74,93] computed
          object: CallExpression[74,90]
            callee: MemberExpression[74,85]
              object: Literal[74,79] value="a,b" raw="\"a,b\""
              property: Identifier[80,85] name="split"
            arguments: Literal[86,89] value="," raw="\",\""
          property: Literal[91,92] value=1 raw="1"
        property: Identifier[94,100] name="length"
  body[1]: VariableDeclaration[102,134] kind="var"
    declarations: VariableDeclarator[106,133]
      id: Identifier[106,115] name="character"
      init: MemberExpression[118,133]
        object: MemberExpression[118,126] computed
          object: Literal[118,123] value="abc" raw="\"abc\""
          property: Literal[124,125] value=0 raw="0"
        property: Identifier[127,133] name="length"
  body[2]: VariableDeclaration[135,160] kind="var"
    declarations: VariableDeclarator[139,159]
      id: Identifier[139,145] name="nested"
      init: MemberExpression[148,159] computed
        object: MemberExpression[148,156] computed
          object: Literal[148,153] value="abc" raw="\"abc\""
          property: Literal[154,155] value=1 raw="1"
        property: Literal[157,158] value=0 raw="0"
  body[3]: VariableDeclaration[161,196] kind="var"
    declarations: VariableDeclarator[165,195]
      id: Identifier[165,171] name="picked"
      init: MemberExpression[174,195]
        object: MemberExpression[174,188] computed
          object: MemberExpression[174,185] computed
            object: ArrayExpression[174,182]
              elements: ArrayExpression[175,181]
                elements: Literal[176,180] value="ab" raw="\"ab\""
            property: Literal[183,184] value=0 raw="0"
          property: Literal[186,187] value=0 raw="0"
        property: Identifier[189,195] name="length"
  body[4]: FunctionDeclaration[226,279]
    id: Identifier[235,239] name="kept"
    params: Identifier[240,246] name="object"
    body: BlockStatement[248,279]
      body: ReturnStatement[251,277]
        argument: MemberExpression[258,276]
          object: MemberExpression[258,269]
            object: Identifier[258,264] name="object"
            property: Identifier[265,269] name="name"
          property: Identifier[270,276] name="length"
  body[5]: ExpressionStatement[280,349]
    expression: CallExpression[280,348]
      callee: MemberExpression[280,291]
        object: Identifier[280,287] name="console"
        property: Identifier[288,291] name="log"
      arguments[0]: Identifier[292,297] name="split"
      arguments[1]: Identifier[299,308] name="character"
      arguments[2]: Identifier[310,316] name="nested"
      arguments[3]: Identifier[318,324] name="picked"
      arguments[4]: CallExpression[326,347]
        callee: Identifier[326,330] name="kept"
        arguments: ObjectExpression[331,346]
          properties: Property[333,344] kind="init"
            key: Identifier[333,337] name="name"
            value: Literal[339,344] value="xyz" raw="\"xyz\""
```

## prints {"mode":"beautify"}: code

```
var split = "a,b".split(",")[1].length;
var character = "abc"[0].length;
var nested = "abc"[1][0];
var picked = [["ab"]][0][0].length;
function kept(object) {
  return object.name.length;
}
console.log(split, character, nested, picked, kept({ name: "xyz" }));
```

## prints {"mode":"minify"}: code

```
var split="a,b".split(",")[1].length;var character="abc"[0].length;var nested="abc"[1][0];var picked=[["ab"]][0][0].length;function kept(object){return object.name.length}console.log(split,character,nested,picked,kept({name:"xyz"}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var split=1,character=1,nested="b",picked=2;function kept(object){return object.name.length}console.log(split,character,nested,picked,kept({name:"xyz"}));
```

## prints {"mode":"minify","compress":{}}: code

```
var split=1,character=1,nested="b",picked=2;function kept(e){return e.name.length}console.log(split,character,nested,picked,kept({name:"xyz"}));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var split=1,character=1,nested="b",picked=2;function kept(object){return object.name.length}console.log(split,character,nested,picked,kept({name:"xyz"}));
```

## prints {"mode":"copy"}: code

```
// A read off a member folding to a string reads that string.
var split = "a,b".split(",")[1].length;
var character = "abc"[0].length;
var nested = "abc"[1][0];
var picked = [["ab"]][0][0].length;
// A member not known stays.
function kept(object) {
	return object.name.length;
}
console.log(split, character, nested, picked, kept({ name: "xyz" }));

```
