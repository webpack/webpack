## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[16,19] ([19,20] )[20,21] {[22,23] const[32,37] name[38,44] =[45,46] name[47,52] .[52,53] name[53,59] %[60,61] num[62,63] ?[76,77] name[78,83] [[83,84] name[84,88] ][88,89] .[89,90] name[90,97] ([97,98] )[98,99] :[112,113] ([114,115] name[115,120] [[120,121] name[121,125] +/-[126,127] num[128,129] ][129,130] .[130,131] name[131,138] ([138,139] )[139,140] +/-[141,142] name[143,148] [[148,149] name[149,153] ][153,154] .[154,155] name[155,162] ([162,163] )[163,164] )[164,165] /[166,167] num[168,171]=2 ;[171,172] }[177,178] }[179,180] end=181
```

## parses: tree

```
Program[0,181] sourceType="module"
  body: ClassDeclaration[0,180]
    id: Identifier[6,9] name="foo"
    body: ClassBody[10,180]
      body: MethodDefinition[16,178] kind="method"
        key: Identifier[16,19] name="bar"
        value: FunctionExpression[19,178]
          body: BlockStatement[22,178]
            body: VariableDeclaration[32,172] kind="const"
              declarations: VariableDeclarator[38,171]
                id: Identifier[38,44] name="median"
                init: ConditionalExpression[47,171]
                  test: BinaryExpression[47,63] operator="%"
                    left: MemberExpression[47,59]
                      object: Identifier[47,52] name="dates"
                      property: Identifier[53,59] name="length"
                    right: Literal[62,63] value=2 raw="2"
                  consequent: CallExpression[78,99]
                    callee: MemberExpression[78,97]
                      object: MemberExpression[78,89] computed
                        object: Identifier[78,83] name="dates"
                        property: Identifier[84,88] name="half"
                      property: Identifier[90,97] name="getTime"
                  alternate: BinaryExpression[114,171] operator="/"
                    left: BinaryExpression[115,164] operator="+"
                      left: CallExpression[115,140]
                        callee: MemberExpression[115,138]
                          object: MemberExpression[115,130] computed
                            object: Identifier[115,120] name="dates"
                            property: BinaryExpression[121,129] operator="-"
                              left: Identifier[121,125] name="half"
                              right: Literal[128,129] value=1 raw="1"
                          property: Identifier[131,138] name="getTime"
                      right: CallExpression[143,164]
                        callee: MemberExpression[143,162]
                          object: MemberExpression[143,154] computed
                            object: Identifier[143,148] name="dates"
                            property: Identifier[149,153] name="half"
                          property: Identifier[155,162] name="getTime"
                    right: Literal[168,171] value=2 raw="2.0"
```

## prints {"mode":"beautify"}: code

```
class foo {
  bar() {
    const median =
      dates.length % 2 ? dates[half].getTime() : (
            dates[half - 1].getTime() + dates[half].getTime()
          ) /
        2;
  }
}
```

## prints {"mode":"minify"}: code

```
class foo{bar(){const median=dates.length%2?dates[half].getTime():(dates[half-1].getTime()+dates[half].getTime())/2}}
```

## prints {"mode":"copy"}: code

```
class foo {
    bar() {
        const median = dates.length % 2
            ? dates[half].getTime()
            : (dates[half - 1].getTime() + dates[half].getTime()) / 2.0;
    }
}

```
