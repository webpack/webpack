## tokenizes: tokens

```
comment[0,84|2,84|0,2]// var[85,88] name[89,90] =[91,92] string[93,96|94,95]="q" ;[96,97] name[98,105] .[105,106] name[106,109] ([109,110] `[110,111] template[111,113] `[113,114] [[114,115] num[115,116] ][116,117] ,[117,118] `[119,120] template[120,122] `[122,123] [[123,124] num[124,125] ][125,126] ,[126,127] `[128,129] template[129,130] ${[130,132] name[132,133] }[133,134] template[134,134] `[134,135] [[135,136] num[136,137] ][137,138] ,[138,139] `[140,141] template[141,144] `[144,145] [[145,146] string[146,149|147,148]="7" ][149,150] ,[150,151] `[152,153] template[153,154] `[154,155] [[155,156] num[156,157] ][157,158] ,[158,159] `[160,161] template[161,163] `[163,164] .[164,165] name[165,166] )[166,167] ;[167,168] end=169
```

## parses: tree

```
Program[0,169] sourceType="module"
  body[0]: VariableDeclaration[85,97] kind="var"
    declarations: VariableDeclarator[89,96]
      id: Identifier[89,90] name="x"
      init: Literal[93,96] value="q" raw="\"q\""
  body[1]: ExpressionStatement[98,168]
    expression: CallExpression[98,167]
      callee: MemberExpression[98,109]
        object: Identifier[98,105] name="console"
        property: Identifier[106,109] name="log"
      arguments[0]: MemberExpression[110,117] computed
        object: TemplateLiteral[110,114]
          quasis: TemplateElement[111,113] value={"raw":"ab","cooked":"ab"} tail
        property: Literal[115,116] value=5 raw="5"
      arguments[1]: MemberExpression[119,126] computed
        object: TemplateLiteral[119,123]
          quasis: TemplateElement[120,122] value={"raw":"ab","cooked":"ab"} tail
        property: Literal[124,125] value=1 raw="1"
      arguments[2]: MemberExpression[128,138] computed
        object: TemplateLiteral[128,135]
          quasis[0]: TemplateElement[129,130] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[134,134] value={"raw":"","cooked":""} tail
          expressions: Identifier[132,133] name="x"
        property: Literal[136,137] value=9 raw="9"
      arguments[3]: MemberExpression[140,150] computed
        object: TemplateLiteral[140,145]
          quasis: TemplateElement[141,144] value={"raw":"abc","cooked":"abc"} tail
        property: Literal[146,149] value="7" raw="\"7\""
      arguments[4]: MemberExpression[152,158] computed
        object: TemplateLiteral[152,155]
          quasis: TemplateElement[153,154] value={"raw":"é","cooked":"é"} tail
        property: Literal[156,157] value=1 raw="1"
      arguments[5]: MemberExpression[160,166]
        object: TemplateLiteral[160,164]
          quasis: TemplateElement[161,163] value={"raw":"ab","cooked":"ab"} tail
        property: Identifier[165,166] name="p"
```

## prints {"mode":"beautify"}: code

```
var x = "q";
console.log(`ab`[5], `ab`[1], `a${x}`[9], `abc`["7"], `é`[1], `ab`.p);
```

## prints {"mode":"minify"}: code

```
var x="q";console.log(`ab`[5],`ab`[1],`a${x}`[9],`abc`["7"],`é`[1],`ab`.p);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x="q";console.log(void 0,"b",`a${x}`[9],void 0,void 0,"ab".p);
```

## prints {"mode":"copy"}: code

```
// A template substituting nothing reads `undefined` past its end, as a string does.
var x = "q";
console.log(`ab`[5], `ab`[1], `a${x}`[9], `abc`["7"], `é`[1], `ab`.p);

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log(void 0,"b",void 0,void 0,void 0,"ab".p);
```
