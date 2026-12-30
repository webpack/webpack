## blanks: errors

```
error[0,9]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,41] sourceType="module"
  body: TSModuleDeclaration[0,40] kind="namespace"
    id: Identifier[10,16] name="Values"
    body: TSModuleBlock[17,40]
      body[0]: ExpressionStatement[20,24]
        expression: Identifier[20,24] name="type"
      body[1]: ExpressionStatement[26,38]
        expression: AssignmentExpression[26,37] operator="="
          left: Identifier[26,28] name="Id"
          right: Identifier[31,37] name="string"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace Values {
  type;
  Id = string;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace Values{type;Id=string}
```
