## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] =[15,16] [[17,18] ...[18,21] name[21,28] ([28,29] string[29,34|30,33]="./a" )[34,35] ][35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,6] name="module"
        property: Identifier[7,14] name="exports"
      right: ArrayExpression[17,36]
        elements: SpreadElement[18,35]
          argument: CallExpression[21,35]
            callee: Identifier[21,28] name="require"
            arguments: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
module.exports = [ ...require("./a") ];
```

## prints {"mode":"minify"}: code

```
module.exports=[...require("./a")];
```
