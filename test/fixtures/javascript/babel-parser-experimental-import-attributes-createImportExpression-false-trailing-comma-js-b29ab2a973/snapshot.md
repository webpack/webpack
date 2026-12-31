## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,21|17,20]="foo" with[22,26] {[27,28] name[29,33] :[33,34] string[35,41|36,40]="json" ,[41,42] }[43,44] export[45,51] {[52,53] default[54,61] name[62,64] name[65,68] }[69,70] name[71,75] string[76,81|77,80]="foo" with[82,86] {[87,88] name[89,93] :[93,94] string[95,101|96,100]="json" ,[101,102] }[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ImportDeclaration[0,44]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,21] value="foo" raw="\"foo\""
    attributes: ImportAttribute[29,41]
      key: Identifier[29,33] name="type"
      value: Literal[35,41] value="json" raw="\"json\""
  body[1]: ExportNamedDeclaration[45,104]
    specifiers: ExportSpecifier[54,68]
      local: Identifier[54,61] name="default"
      exported: Identifier[65,68] name="foo"
    source: Literal[76,81] value="foo" raw="\"foo\""
    attributes: ImportAttribute[89,101]
      key: Identifier[89,93] name="type"
      value: Literal[95,101] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import foo from "foo" with { type: "json" };
export { default as foo } from "foo" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import foo from"foo"with{type:"json"};export{default as foo}from"foo"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import foo from "foo" with { type: "json", }
export { default as foo } from "foo" with { type: "json", }

```
