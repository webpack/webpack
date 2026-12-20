## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,27] :[27,28] num[28,29] }[29,30] )[30,31] [[31,32] string[32,35|33,34]="a" +/-[35,36] string[36,39|37,38]="b" ][39,40] ][40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,42]
      body: ReturnStatement[16,41]
        argument: ArrayExpression[22,41]
          elements: MemberExpression[23,40] computed
            object: ObjectExpression[24,30]
              properties: Property[25,29] kind="init"
                key: Identifier[25,27] name="ab"
                value: Literal[28,29] value=1 raw="1"
            property: BinaryExpression[32,39] operator="+"
              left: Literal[32,35] value="a" raw="\"a\""
              right: Literal[36,39] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ ab: 1 }["a" + "b"]];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{ab:1}["a"+"b"]]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[1]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({ab:1})["a"+"b"]]}
```
