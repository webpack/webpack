## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="foo" with[13,17] {[18,19] name[20,24] :[24,25] string[26,32|27,31]="json" }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ImportDeclaration[0,34]
    source: Literal[7,12] value="foo" raw="\"foo\""
    attributes: ImportAttribute[20,32]
      key: Identifier[20,24] name="type"
      value: Literal[26,32] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import "foo" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import"foo"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import "foo" with { type: "json" }

```
