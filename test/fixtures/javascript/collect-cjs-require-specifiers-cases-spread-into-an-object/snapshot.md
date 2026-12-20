## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] =[15,16] {[17,18] ...[19,22] name[22,29] ([29,30] string[30,35|31,34]="./a" )[35,36] }[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: AssignmentExpression[0,38] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,6] name="module"
        property: Identifier[7,14] name="exports"
      right: ObjectExpression[17,38]
        properties: SpreadElement[19,36]
          argument: CallExpression[22,36]
            callee: Identifier[22,29] name="require"
            arguments: Literal[30,35] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
module.exports = { ...require("./a") };
```

## prints {"mode":"minify"}: code

```
module.exports={...require("./a")};
```
