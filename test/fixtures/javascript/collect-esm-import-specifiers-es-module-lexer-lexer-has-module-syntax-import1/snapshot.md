## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,23|17,22]="./foo" end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,23] value="./foo" raw="\"./foo\""
```

## prints {"mode":"beautify"}: code

```
import foo from "./foo";
```

## prints {"mode":"minify"}: code

```
import foo from"./foo";
```

## prints {"mode":"copy"}: code

```
import foo from "./foo"
```
