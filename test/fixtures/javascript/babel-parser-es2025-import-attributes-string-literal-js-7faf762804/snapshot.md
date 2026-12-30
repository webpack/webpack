## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" with[27,31] {[32,33] for[34,37] :[37,38] string[39,44|40,43]="for" }[45,46] export[47,53] {[54,55] name[56,59] }[60,61] name[62,66] string[67,77|68,76]="foo.json" with[78,82] {[83,84] for[85,88] :[88,89] string[90,95|91,94]="for" }[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ImportDeclaration[0,46]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,26] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[34,44]
      key: Identifier[34,37] name="for"
      value: Literal[39,44] value="for" raw="\"for\""
  body[1]: ExportNamedDeclaration[47,97]
    specifiers: ExportSpecifier[56,59]
      local: Identifier[56,59] name="foo"
      exported: Identifier[56,59] name="foo"
    source: Literal[67,77] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[85,95]
      key: Identifier[85,88] name="for"
      value: Literal[90,95] value="for" raw="\"for\""
```

## prints {"mode":"beautify"}: code

```
import foo from "foo.json" with { for: "for" };
export { foo } from "foo.json" with { for: "for" };
```

## prints {"mode":"minify"}: code

```
import foo from"foo.json"with{for:"for"};export{foo}from"foo.json"with{for:"for"};
```

## prints {"mode":"copy"}: code

```
import foo from "foo.json" with { for: "for" }
export { foo } from "foo.json" with { for: "for" }

```
