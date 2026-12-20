## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] name[8,15] .[15,16] name[16,19] ([19,20] `[20,21] template[21,21] ${[21,23] num[23,24] ,[24,25] num[25,26] }[26,27] template[27,28] ${[28,30] regexp[30,33|31,32]=/a/ ,[33,34] regexp[34,37|35,36]=/b/ }[37,38] template[38,38] `[38,39] ,[39,40] `[40,41] template[41,42] ${[42,44] ([44,45] num[45,46] ,[46,47] regexp[47,51|48,49|50,51]=/c/g )[51,52] }[52,53] template[53,53] `[53,54] ,[54,55] `[55,56] template[56,57] ${[57,59] ([59,60] name[60,61] ++/--[61,63] ,[63,64] regexp[64,67|65,66]=/d/ )[67,68] }[68,69] template[69,69] `[69,70] ,[70,71] name[71,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="n"
      init: Literal[6,7] value=0 raw="0"
  body[1]: ExpressionStatement[8,73]
    expression: CallExpression[8,73]
      callee: MemberExpression[8,19]
        object: Identifier[8,15] name="console"
        property: Identifier[16,19] name="log"
      arguments[0]: TemplateLiteral[20,39]
        quasis[0]: TemplateElement[21,21] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[27,28] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[38,38] value={"raw":"","cooked":""} tail
        expressions[0]: SequenceExpression[23,26]
          expressions[0]: Literal[23,24] value=1 raw="1"
          expressions[1]: Literal[25,26] value=2 raw="2"
        expressions[1]: SequenceExpression[30,37]
          expressions[0]: Literal[30,33] raw="/a/"
          expressions[1]: Literal[34,37] raw="/b/"
      arguments[1]: TemplateLiteral[40,54]
        quasis[0]: TemplateElement[41,42] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[53,53] value={"raw":"","cooked":""} tail
        expressions: SequenceExpression[45,51]
          expressions[0]: Literal[45,46] value=0 raw="0"
          expressions[1]: Literal[47,51] raw="/c/g"
      arguments[2]: TemplateLiteral[55,70]
        quasis[0]: TemplateElement[56,57] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[69,69] value={"raw":"","cooked":""} tail
        expressions: SequenceExpression[60,67]
          expressions[0]: UpdateExpression[60,63] operator="++"
            argument: Identifier[60,61] name="n"
          expressions[1]: Literal[64,67] raw="/d/"
      arguments[3]: Identifier[71,72] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
console.log(`${1, 2} ${/a/, /b/}`, `a${0, /c/g}`, `a${n++, /d/}`, n);
```

## prints {"mode":"minify"}: code

```
var n=0;console.log(`${1,2} ${/a/,/b/}`,`a${0,/c/g}`,`a${n++,/d/}`,n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;console.log("2 /b/","a/c/g",`a${n++,/d/}`,n);
```

## prints {"mode":"copy"}: code

```
var n=0;console.log(`${1,2} ${/a/,/b/}`,`a${(0,/c/g)}`,`a${(n++,/d/)}`,n)
```
