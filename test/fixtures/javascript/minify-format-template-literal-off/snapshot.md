## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,24] )[24,25] {[26,27] return[29,35] string[36,58|37,57]="Cannot find module '" +/-[59,60] name[61,68] +/-[69,70] string[71,74|72,73]="'" ;[74,75] }[76,77] const[78,83] name[84,89] =[90,91] string[92,99|93,98]="plain" ;[99,100] const[101,106] name[107,113] =[114,115] string[116,125|117,124]="prefix-" .[125,126] name[126,132] ([132,133] name[133,138] )[138,139] ;[139,140] const[141,146] name[147,152] =[153,154] string[155,185|156,184]="a\nb\nc\nd\ne\nf\ng\nh\ni\nj" ;[185,186] const[187,192] name[193,200] =[201,202] `[203,204] template[204,209] ${[209,211] name[211,216] }[216,217] template[217,217] `[217,218] ;[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,239] ([239,240] string[240,245|241,244]="./x" )[245,246] ,[246,247] name[248,253] ,[253,254] name[255,261] ,[261,262] name[263,268] ,[268,269] name[270,277] )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,16] name="missing"
    params: Identifier[17,24] name="request"
    body: BlockStatement[26,77]
      body: ReturnStatement[29,75]
        argument: BinaryExpression[36,74] operator="+"
          left: BinaryExpression[36,68] operator="+"
            left: Literal[36,58] value="Cannot find module '" raw="\"Cannot find module '\""
            right: Identifier[61,68] name="request"
          right: Literal[71,74] value="'" raw="\"'\""
  body[1]: VariableDeclaration[78,100] kind="const"
    declarations: VariableDeclarator[84,99]
      id: Identifier[84,89] name="plain"
      init: Literal[92,99] value="plain" raw="\"plain\""
  body[2]: VariableDeclaration[101,140] kind="const"
    declarations: VariableDeclarator[107,139]
      id: Identifier[107,113] name="joined"
      init: CallExpression[116,139]
        callee: MemberExpression[116,132]
          object: Literal[116,125] value="prefix-" raw="\"prefix-\""
          property: Identifier[126,132] name="concat"
        arguments: Identifier[133,138] name="plain"
  body[3]: VariableDeclaration[141,186] kind="const"
    declarations: VariableDeclarator[147,185]
      id: Identifier[147,152] name="lines"
      init: Literal[155,185] value="a\nb\nc\nd\ne\nf\ng\nh\ni\nj" raw="\"a\\nb\\nc\\nd\\ne\\nf\\ng\\nh\\ni\\nj\""
  body[4]: VariableDeclaration[187,219] kind="const"
    declarations: VariableDeclarator[193,218]
      id: Identifier[193,200] name="written"
      init: TemplateLiteral[203,218]
        quasis[0]: TemplateElement[204,209] value={"raw":"kept ","cooked":"kept "}
        quasis[1]: TemplateElement[217,217] value={"raw":"","cooked":""} tail
        expressions: Identifier[211,216] name="plain"
  body[5]: ExpressionStatement[220,279]
    expression: CallExpression[220,278]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments[0]: CallExpression[232,246]
        callee: Identifier[232,239] name="missing"
        arguments: Literal[240,245] value="./x" raw="\"./x\""
      arguments[1]: Identifier[248,253] name="plain"
      arguments[2]: Identifier[255,261] name="joined"
      arguments[3]: Identifier[263,268] name="lines"
      arguments[4]: Identifier[270,277] name="written"
```

## prints {"mode":"minify"}: code

```
function missing(request){return"Cannot find module '"+request+"'"}const plain="plain";const joined="prefix-".concat(plain);const lines="a\nb\nc\nd\ne\nf\ng\nh\ni\nj";const written=`kept ${plain}`;console.log(missing("./x"),plain,joined,lines,written);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function missing(request){return`Cannot find module '`+request+`'`}const plain=`plain`,joined=`prefix-plain`,lines=`a\nb\nc\nd\ne\nf\ng\nh\ni\nj`,written=`kept plain`;console.log(missing(`./x`),plain,joined,lines,written);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false,"format":{"templateLiteral":false}}: code

```
function missing(request){return"Cannot find module '"+request+"'"}const plain="plain",joined="prefix-plain",lines="a\nb\nc\nd\ne\nf\ng\nh\ni\nj",written="kept plain";console.log(missing("./x"),plain,joined,lines,written);
```
