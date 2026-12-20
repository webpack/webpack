## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="x" name[11,17] ([18,19] {[19,20] name[20,24] :[24,25] string[26,32|27,31]="json" }[32,33] )[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ImportDeclaration[0,10]
    source: Literal[7,10] value="x" raw="\"x\""
  body[1]: ExpressionStatement[11,35]
    expression: CallExpression[11,34]
      callee: Identifier[11,17] name="assert"
      arguments: ObjectExpression[19,33]
        properties: Property[20,32] kind="init"
          key: Identifier[20,24] name="type"
          value: Literal[26,32] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
import "x";
assert({ type: "json" });
```

## prints {"mode":"minify"}: code

```
import"x";assert({type:"json"});
```

## prints {"mode":"copy"}: code

```
import "x"
assert ({type: 'json'});

```
