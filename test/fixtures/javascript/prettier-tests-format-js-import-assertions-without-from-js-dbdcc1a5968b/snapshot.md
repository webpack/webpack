## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="foo" name[13,19] {[20,21] name[22,26] :[26,27] string[28,34|29,33]="json" }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ImportDeclaration[0,36]
    source: Literal[7,12] value="foo" raw="\"foo\""
    attributes: ImportAttribute[22,34]
      key: Identifier[22,26] name="type"
      value: Literal[28,34] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import "foo" assert { type: "json" };
```

## prints {"mode":"minify"}: code

```
import"foo"assert{type:"json"};
```

## prints {"mode":"copy"}: code

```
import "foo" assert { type: "json" }

```
