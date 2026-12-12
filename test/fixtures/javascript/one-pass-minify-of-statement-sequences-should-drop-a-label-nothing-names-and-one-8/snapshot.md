## tokenizes: tokens

```
name[0,1] :[1,2] name[2,9] .[9,10] name[10,13] ([13,14] string[14,22|15,21]="unused" )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: LabeledStatement[0,23]
    label: Identifier[0,1] name="U"
    body: ExpressionStatement[2,23]
      expression: CallExpression[2,23]
        callee: MemberExpression[2,13]
          object: Identifier[2,9] name="console"
          property: Identifier[10,13] name="log"
        arguments: Literal[14,22] value="unused" raw="\"unused\""
```

## prints {"mode":"beautify"}: code

```
U: console.log("unused");
```

## prints {"mode":"minify"}: code

```
U:console.log("unused");
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
console.log("unused");
```

## prints {"mode":"copy"}: code

```
U:console.log("unused")
```
