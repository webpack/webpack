## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="foo" with[13,17] {[18,19] string[20,26|21,25]="type" :[26,27] string[28,34|29,33]="json" }[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ImportDeclaration[0,37]
    source: Literal[7,12] value="foo" raw="\"foo\""
    attributes: ImportAttribute[20,34]
      key: Literal[20,26] value="type" raw="\"type\""
      value: Literal[28,34] value="json" raw="\"json\""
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
import "foo" with { "type": "json" };

```
