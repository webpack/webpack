## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] .[11,12] name[12,19] ([19,20] string[20,28|21,27]="./nope" )[28,29] ;[29,30] import[31,37] string[38,43|39,42]="./a" ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: CallExpression[0,29]
      callee: MemberExpression[0,19]
        object: MetaProperty[0,11]
          meta: Identifier[0,6] name="import"
          property: Identifier[7,11] name="meta"
        property: Identifier[12,19] name="resolve"
      arguments: Literal[20,28] value="./nope" raw="\"./nope\""
  body[1]: ImportDeclaration[31,44]
    source: Literal[38,43] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import.meta.resolve("./nope");
import "./a";
```

## prints {"mode":"minify"}: code

```
import.meta.resolve("./nope");import"./a";
```

## prints {"mode":"copy"}: code

```
import.meta.resolve("./nope"); import "./a";
```
