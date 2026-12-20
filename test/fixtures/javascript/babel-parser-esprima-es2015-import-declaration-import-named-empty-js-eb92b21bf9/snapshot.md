## tokenizes: tokens

```
import[0,6] {[7,8] }[8,9] name[10,14] string[15,20|16,19]="foo" ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ImportDeclaration[0,21]
    source: Literal[15,20] value="foo" raw="\"foo\""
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
import {} from "foo";

```
