## tokenizes: tokens

```
export[0,6] {[7,8] string[9,14|10,13]="foo" }[15,16] name[17,21] string[22,32|23,31]="module-a" ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExportNamedDeclaration[0,33]
    specifiers: ExportSpecifier[9,14]
      local: Literal[9,14] value="foo" raw="\"foo\""
      exported: Literal[9,14] value="foo" raw="\"foo\""
    source: Literal[22,32] value="module-a" raw="\"module-a\""
```

## prints {"mode":"beautify"}: code

```
export { "foo" } from "module-a";
```

## prints {"mode":"minify"}: code

```
export{"foo"}from"module-a";
```

## prints {"mode":"copy"}: code

```
export { "foo" } from "module-a";

```
