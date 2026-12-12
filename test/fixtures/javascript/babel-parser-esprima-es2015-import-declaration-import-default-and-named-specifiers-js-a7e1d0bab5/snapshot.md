## tokenizes: tokens

```
import[0,6] name[7,10] ,[10,11] {[12,13] name[13,16] }[16,17] name[18,22] string[23,28|24,27]="foo" ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ImportDeclaration[0,29]
    specifiers[0]: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    specifiers[1]: ImportSpecifier[13,16]
      imported: Identifier[13,16] name="bar"
      local: Identifier[13,16] name="bar"
    source: Literal[23,28] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import foo, { bar } from "foo";
```

## prints {"mode":"minify"}: code

```
import foo,{bar}from"foo";
```

## prints {"mode":"copy"}: code

```
import foo, {bar} from "foo";

```
