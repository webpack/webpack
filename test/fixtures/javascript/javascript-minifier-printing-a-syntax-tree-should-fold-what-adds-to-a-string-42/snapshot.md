## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] string[23,25|24,24]="" +/-[25,26] ([26,27] name[27,28] .[28,29] name[29,30] =[30,31] string[31,34|32,33]="x" )[34,35] ][35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,37]
      body: ReturnStatement[16,36]
        argument: ArrayExpression[22,36]
          elements: BinaryExpression[23,35] operator="+"
            left: Literal[23,25] raw="\"\""
            right: AssignmentExpression[27,34] operator="="
              left: MemberExpression[27,30]
                object: Identifier[27,28] name="b"
                property: Identifier[29,30] name="c"
              right: Literal[31,34] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return ["" + (b.c = "x")];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[""+(b.c="x")]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[""+(b.c="x")]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[""+(b.c="x")]}
```
