## tokenizes: tokens

```
function[0,8] name[9,13] ([14,15] {[16,17] name[17,18] =[18,19] num[19,20] ,[20,21] name[26,27] =[32,33] num[36,37] }[42,43] )[49,50] {[51,52] function[55,63] name[64,68] ([69,70] {[71,72] name[72,73] =[73,74] num[74,75] ,[75,76] name[81,82] =[87,88] num[91,92] }[97,98] )[104,105] {[106,107] function[112,120] name[121,125] ([126,127] {[128,129] name[129,130] =[130,131] num[131,132] ,[132,133] name[138,139] =[144,145] num[148,149] }[154,155] )[161,162] {[163,164] `[178,179] template[179,244] `[244,245] }[250,251] }[254,255] }[256,257] end=258
```

## parses: tree

```
Program[0,258] sourceType="module"
  body: FunctionDeclaration[0,257]
    id: Identifier[9,13] name="ugly"
    params: ObjectPattern[16,43]
      properties[0]: Property[17,20] shorthand kind="init"
        key: Identifier[17,18] name="a"
        value: AssignmentPattern[17,20]
          left: Identifier[17,18] name="a"
          right: Literal[19,20] value=1 raw="1"
      properties[1]: Property[26,37] shorthand kind="init"
        key: Identifier[26,27] name="b"
        value: AssignmentPattern[26,37]
          left: Identifier[26,27] name="b"
          right: Literal[36,37] value=2 raw="2"
    body: BlockStatement[51,257]
      body: FunctionDeclaration[55,255]
        id: Identifier[64,68] name="ugly"
        params: ObjectPattern[71,98]
          properties[0]: Property[72,75] shorthand kind="init"
            key: Identifier[72,73] name="a"
            value: AssignmentPattern[72,75]
              left: Identifier[72,73] name="a"
              right: Literal[74,75] value=1 raw="1"
          properties[1]: Property[81,92] shorthand kind="init"
            key: Identifier[81,82] name="b"
            value: AssignmentPattern[81,92]
              left: Identifier[81,82] name="b"
              right: Literal[91,92] value=2 raw="2"
        body: BlockStatement[106,255]
          body: FunctionDeclaration[112,251]
            id: Identifier[121,125] name="ugly"
            params: ObjectPattern[128,155]
              properties[0]: Property[129,132] shorthand kind="init"
                key: Identifier[129,130] name="a"
                value: AssignmentPattern[129,132]
                  left: Identifier[129,130] name="a"
                  right: Literal[131,132] value=1 raw="1"
              properties[1]: Property[138,149] shorthand kind="init"
                key: Identifier[138,139] name="b"
                value: AssignmentPattern[138,149]
                  left: Identifier[138,139] name="b"
                  right: Literal[148,149] value=2 raw="2"
            body: BlockStatement[163,251]
              body: ExpressionStatement[178,245]
                expression: TemplateLiteral[178,245]
                  quasis: TemplateElement[179,244] value={"raw":"multiline template string\n              with too much indentation","cooked":"multiline template string\n              with too much indentation"} tail
```

## prints {"mode":"beautify"}: code

```
function ugly({ a = 1, b = 2 }) {
  function ugly({ a = 1, b = 2 }) {
    function ugly({ a = 1, b = 2 }) {
      `multiline template string\n              with too much indentation`;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function ugly({a=1,b=2}){function ugly({a=1,b=2}){function ugly({a=1,b=2}){`multiline template string\n              with too much indentation`}}}
```

## prints {"mode":"copy"}: code

```
function ugly ( {a=1,     b     =   2     }      ) {
  function ugly ( {a=1,     b     =   2     }      ) {
    function ugly ( {a=1,     b     =   2     }      ) {
             `multiline template string
              with too much indentation`
    }
  }
}

```
