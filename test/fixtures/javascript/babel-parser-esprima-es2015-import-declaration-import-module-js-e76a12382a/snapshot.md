## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="foo" ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ImportDeclaration[0,13]
    source: Literal[7,12] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import "foo";
```

## prints {"mode":"minify"}: code

```
import"foo";
```

## prints {"mode":"copy"}: code

```
import "foo";

```
