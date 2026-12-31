## tokenizes: tokens

```
import[7,13] name[14,17] name[18,22] string[23,31|24,30]="module" with[32,36] {[37,38] name[39,43] :[43,44] string[45,51|46,50]="json" }[52,53] import[60,66] name[67,70] name[71,75] string[76,85|77,84]="module2" with[86,90] {[91,92] name[93,97] :[97,98] string[99,104|100,103]="css" ,[104,105] name[106,115] :[115,116] string[117,129|118,128]="sha384-abc" }[130,131] import[138,144] {[145,146] name[147,150] }[151,152] name[153,157] string[158,167|159,166]="module3" with[168,172] {[173,174] string[175,187|176,186]="custom-key" :[187,188] string[189,196|190,195]="value" }[197,198] import[205,211] *[212,213] name[214,216] name[217,219] name[220,224] string[225,234|226,233]="module4" with[235,239] {[240,241] name[242,246] :[246,247] string[248,254|249,253]="json" }[255,256] import[263,269] string[270,279|271,278]="module5" with[280,284] {[285,286] name[287,291] :[291,292] string[293,299|294,298]="json" }[300,301] import[308,314] name[315,322] name[323,327] string[328,337|329,336]="module6" end=342
```

## parses: tree

```
Program[0,342] sourceType="module"
  body[0]: ImportDeclaration[7,53]
    specifiers: ImportDefaultSpecifier[14,17]
      local: Identifier[14,17] name="foo"
    source: Literal[23,31] value="module" raw="'module'"
    attributes: ImportAttribute[39,51]
      key: Identifier[39,43] name="type"
      value: Literal[45,51] value="json" raw="\"json\""
  body[1]: ImportDeclaration[60,131]
    specifiers: ImportDefaultSpecifier[67,70]
      local: Identifier[67,70] name="bar"
    source: Literal[76,85] value="module2" raw="'module2'"
    attributes[0]: ImportAttribute[93,104]
      key: Identifier[93,97] name="type"
      value: Literal[99,104] value="css" raw="'css'"
    attributes[1]: ImportAttribute[106,129]
      key: Identifier[106,115] name="integrity"
      value: Literal[117,129] value="sha384-abc" raw="\"sha384-abc\""
  body[2]: ImportDeclaration[138,198]
    specifiers: ImportSpecifier[147,150]
      imported: Identifier[147,150] name="baz"
      local: Identifier[147,150] name="baz"
    source: Literal[158,167] value="module3" raw="'module3'"
    attributes: ImportAttribute[175,196]
      key: Literal[175,187] value="custom-key" raw="\"custom-key\""
      value: Literal[189,196] value="value" raw="\"value\""
  body[3]: ImportDeclaration[205,256]
    specifiers: ImportNamespaceSpecifier[212,219]
      local: Identifier[217,219] name="ns"
    source: Literal[225,234] value="module4" raw="'module4'"
    attributes: ImportAttribute[242,254]
      key: Identifier[242,246] name="type"
      value: Literal[248,254] value="json" raw="\"json\""
  body[4]: ImportDeclaration[263,301]
    source: Literal[270,279] value="module5" raw="'module5'"
    attributes: ImportAttribute[287,299]
      key: Identifier[287,291] name="type"
      value: Literal[293,299] value="json" raw="\"json\""
  body[5]: ImportDeclaration[308,337]
    specifiers: ImportDefaultSpecifier[315,322]
      local: Identifier[315,322] name="noAttrs"
    source: Literal[328,337] value="module6" raw="'module6'"
```

## prints {"mode":"beautify"}: code

```
import foo from "module" with { type: "json" };
import bar from "module2" with { type: "css", integrity: "sha384-abc" };
import { baz } from "module3" with { "custom-key": "value" };
import * as ns from "module4" with { type: "json" };
import "module5" with { type: "json" };
import noAttrs from "module6";
```

## prints {"mode":"minify"}: code

```
import foo from"module"with{type:"json"};import bar from"module2"with{type:"css",integrity:"sha384-abc"};import{baz}from"module3"with{"custom-key":"value"};import*as ns from"module4"with{type:"json"};import"module5"with{type:"json"};import noAttrs from"module6";
```

## prints {"mode":"copy"}: code

```

      import foo from 'module' with { type: "json" }
      import bar from 'module2' with { type: 'css', integrity: "sha384-abc" }
      import { baz } from 'module3' with { "custom-key": "value" }
      import * as ns from 'module4' with { type: "json" }
      import 'module5' with { type: "json" }
      import noAttrs from 'module6'
    
```
