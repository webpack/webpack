## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] [[25,26] string[26,29|27,28]="k" +/-[29,30] num[30,31] ][31,32] :[32,33] num[33,34] }[34,35] )[35,36] .[36,37] name[37,39] ][39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,41]
      body: ReturnStatement[16,40]
        argument: ArrayExpression[22,40]
          elements: MemberExpression[23,39]
            object: ObjectExpression[24,35]
              properties: Property[25,34] computed kind="init"
                key: BinaryExpression[26,31] operator="+"
                  left: Literal[26,29] value="k" raw="'k'"
                  right: Literal[30,31] value=1 raw="1"
                value: Literal[33,34] value=3 raw="3"
            property: Identifier[37,39] name="k1"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ ["k" + 1]: 3 }.k1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{["k"+1]:3}.k1]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[3]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({['k'+1]:3}).k1]}
```
