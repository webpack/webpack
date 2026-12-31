## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" name[27,33] {[34,35] name[36,40] :[40,41] string[42,48|43,47]="true" }[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ImportDeclaration[0,51]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,26] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[36,48]
      key: Identifier[36,40] name="lazy"
      value: Literal[42,48] value="true" raw="\"true\""
```

## prints {"mode":"beautify"}: code

```
import foo from "foo.json" assert { lazy: "true" };
```

## prints {"mode":"minify"}: code

```
import foo from"foo.json"assert{lazy:"true"};
```

## prints {"mode":"copy"}: code

```
import foo from "foo.json" assert { lazy: "true" };

```
