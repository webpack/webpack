## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] num[25,26] :[26,27] string[27,32|28,31]="one" }[32,33] )[33,34] [[34,35] string[35,38|36,37]="1" ][38,39] ][39,40] }[40,41] end=41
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
          elements: MemberExpression[23,39] computed
            object: ObjectExpression[24,33]
              properties: Property[25,32] kind="init"
                key: Literal[25,26] value=1 raw="1"
                value: Literal[27,32] value="one" raw="\"one\""
            property: Literal[35,38] value="1" raw="\"1\""
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ 1: "one" }["1"]];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{1:"one"}["1"]]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return["one"]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({1:"one"})["1"]]}
```
