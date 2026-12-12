## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ImportDeclaration[0,27]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,26] value="foo.json" raw="\"foo.json\""
```

## prints {"mode":"beautify"}: code

```
import foo from "foo.json";
```

## prints {"mode":"minify"}: code

```
import foo from"foo.json";
```

## prints {"mode":"copy"}: code

```
import foo from "foo.json";

```
