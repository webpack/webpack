## tokenizes: tokens

```
const[1,6] name[7,8] =[9,10] name[11,14] /[15,16] regexp[17,20|18,19]=/'/ .[20,21] name[21,25] ([25,26] name[26,27] )[27,28] [[28,29] num[29,30] ][30,31] .[31,32] name[32,37] ([37,38] num[38,39] ,[39,40] +/-[41,42] num[42,43] )[43,44] comment[44,48|46,48|44,46]// end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: VariableDeclaration[1,44] kind="const"
    declarations: VariableDeclarator[7,44]
      id: Identifier[7,8] name="x"
      init: BinaryExpression[11,44] operator="/"
        left: Identifier[11,14] name="num"
        right: CallExpression[17,44]
          callee: MemberExpression[17,37]
            object: MemberExpression[17,31] computed
              object: CallExpression[17,28]
                callee: MemberExpression[17,25]
                  object: Literal[17,20] raw="/'/"
                  property: Identifier[21,25] name="exec"
                arguments: Identifier[26,27] name="l"
              property: Literal[29,30] value=0 raw="0"
            property: Identifier[32,37] name="slice"
          arguments[0]: Literal[38,39] value=1 raw="1"
          arguments[1]: UnaryExpression[41,43] prefix operator="-"
            argument: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const x = num / /'/.exec(l)[0].slice(1, -1);
```

## prints {"mode":"minify"}: code

```
const x=num/ /'/.exec(l)[0].slice(1,-1);
```

## prints {"mode":"copy"}: code

```

const x = num / /'/.exec(l)[0].slice(1, -1)//'"
```
