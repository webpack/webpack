## tokenizes: tokens

```
const[0,5] name[6,19] =[20,21] ([22,23] name[23,28] )[28,29] =>[30,32] {[33,34] if[39,41] ([42,43] name[43,48] .[48,49] name[49,50] )[50,51] {[52,53] name[62,67] ([67,68] string[81,83|82,82]="" ,[83,84] name[97,102] ([102,103] name[120,125] ([125,126] name[126,131] .[131,132] name[132,133] ?.[133,135] name[135,143] ([143,144] )[144,145] )[145,146] .[169,170] name[170,173] ([173,174] num[174,175] ,[175,176] string[177,182|178,181]="day" )[182,183] .[206,207] name[207,218] ([218,219] )[219,220] )[233,234] )[243,244] ;[244,245] }[250,251] }[252,253] ;[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body: VariableDeclaration[0,254] kind="const"
    declarations: VariableDeclarator[6,253]
      id: Identifier[6,19] name="randomFuncion"
      init: ArrowFunctionExpression[22,253]
        params: Identifier[23,28] name="value"
        body: BlockStatement[33,253]
          body: IfStatement[39,251]
            test: MemberExpression[43,50]
              object: Identifier[43,48] name="value"
              property: Identifier[49,50] name="a"
            consequent: BlockStatement[52,251]
              body: ExpressionStatement[62,245]
                expression: CallExpression[62,244]
                  callee: Identifier[62,67] name="funcA"
                  arguments[0]: Literal[81,83] raw="\"\""
                  arguments[1]: CallExpression[97,234]
                    callee: Identifier[97,102] name="funcB"
                    arguments: CallExpression[120,220]
                      callee: MemberExpression[120,218]
                        object: CallExpression[120,183]
                          callee: MemberExpression[120,173]
                            object: CallExpression[120,146]
                              callee: Identifier[120,125] name="dayjs"
                              arguments: ChainExpression[126,145]
                                expression: CallExpression[126,145]
                                  callee: MemberExpression[126,143] optional
                                    object: MemberExpression[126,133]
                                      object: Identifier[126,131] name="value"
                                      property: Identifier[132,133] name="a"
                                    property: Identifier[135,143] name="toString"
                            property: Identifier[170,173] name="add"
                          arguments[0]: Literal[174,175] value=1 raw="1"
                          arguments[1]: Literal[177,182] value="day" raw="\"day\""
                        property: Identifier[207,218] name="toISOString"
```

## prints {"mode":"beautify"}: code

```
const randomFuncion =
  value => {
    if (value.a) {
      funcA("", funcB(dayjs(value.a?.toString()).add(1, "day").toISOString()));
    }
  };
```

## prints {"mode":"minify"}: code

```
const randomFuncion=value=>{if(value.a){funcA("",funcB(dayjs(value.a?.toString()).add(1,"day").toISOString()))}};
```

## prints {"mode":"copy"}: code

```
const randomFuncion = (value) => {
    if (value.a) {
        funcA(
            "",
            funcB(
                dayjs(value.a?.toString())
                      .add(1, "day")
                      .toISOString()
            )
        );
    }
};

```
