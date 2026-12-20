## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] .[11,12] name[12,15] ;[15,16] import[17,23] string[24,29|25,28]="./a" ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: MemberExpression[0,15]
      object: MetaProperty[0,11]
        meta: Identifier[0,6] name="import"
        property: Identifier[7,11] name="meta"
      property: Identifier[12,15] name="url"
  body[1]: ImportDeclaration[17,30]
    source: Literal[24,29] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import.meta.url;
import "./a";
```

## prints {"mode":"minify"}: code

```
import.meta.url;import"./a";
```

## prints {"mode":"copy"}: code

```
import.meta.url; import "./a";
```
