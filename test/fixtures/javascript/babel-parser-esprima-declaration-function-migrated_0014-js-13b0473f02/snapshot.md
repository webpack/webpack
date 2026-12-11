## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] string[18,30|19,29]="use strict" +/-[31,32] num[33,35] ;[35,36] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,13] name="test"
    body: BlockStatement[16,38]
      body: ExpressionStatement[18,36]
        expression: BinaryExpression[18,35] operator="+"
          left: Literal[18,30] value="use strict" raw="\"use strict\""
          right: Literal[33,35] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
function test() {
  "use strict" + 42;
}
```

## prints {"mode":"minify"}: code

```
function test(){"use strict"+42}
```

## prints {"mode":"copy"}: code

```
function test() { "use strict" + 42; }

```
