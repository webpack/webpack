## tokenizes: tokens

```
import[0,6] string[7,20|8,19]="./test.json" comment[21,33|23,31|21,23]/* with[34,38] comment[39,51|41,49|39,41]/* {[53,54] name[55,59] :[59,60] string[61,67|62,66]="json" }[68,69] import[70,76] name[77,78] name[79,83] string[84,97|85,96]="./test.json" comment[98,110|100,108|98,100]/* with[111,115] comment[116,128|118,126|116,118]/* {[130,131] name[132,136] :[136,137] string[138,144|139,143]="json" }[145,146] export[148,154] {[155,156] default[156,163] name[164,166] name[167,168] }[168,169] name[170,174] string[175,188|176,187]="./test.json" comment[189,201|191,199|189,191]/* with[202,206] comment[207,219|209,217|207,209]/* {[221,222] name[223,227] :[227,228] string[229,235|230,234]="json" }[236,237] export[239,245] *[246,247] name[248,252] string[253,266|254,265]="./test.json" comment[267,279|269,277|267,269]/* with[280,284] comment[285,297|287,295|285,287]/* {[299,300] name[301,305] :[305,306] string[307,313|308,312]="json" }[314,315] end=316
```

## parses: tree

```
Program[0,316] sourceType="module"
  body[0]: ImportDeclaration[0,69]
    source: Literal[7,20] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[55,67]
      key: Identifier[55,59] name="type"
      value: Literal[61,67] value="json" raw="\"json\""
  body[1]: ImportDeclaration[70,146]
    specifiers: ImportDefaultSpecifier[77,78]
      local: Identifier[77,78] name="a"
    source: Literal[84,97] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[132,144]
      key: Identifier[132,136] name="type"
      value: Literal[138,144] value="json" raw="\"json\""
  body[2]: ExportNamedDeclaration[148,237]
    specifiers: ExportSpecifier[156,168]
      local: Identifier[156,163] name="default"
      exported: Identifier[167,168] name="c"
    source: Literal[175,188] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[223,235]
      key: Identifier[223,227] name="type"
      value: Literal[229,235] value="json" raw="\"json\""
  body[3]: ExportAllDeclaration[239,315]
    source: Literal[253,266] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[301,313]
      key: Identifier[301,305] name="type"
      value: Literal[307,313] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import "./test.json" with { type: "json" };
import a from "./test.json" with { type: "json" };

export { default as c } from "./test.json" with { type: "json" };

export * from "./test.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import"./test.json"with{type:"json"};import a from"./test.json"with{type:"json"};export{default as c}from"./test.json"with{type:"json"};export*from"./test.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import "./test.json" /* assert */ with /* assert */  { type: "json" }
import a from "./test.json" /* assert */ with /* assert */  { type: "json" }

export {default as c} from "./test.json" /* assert */ with /* assert */  { type: "json" }

export * from "./test.json" /* assert */ with /* assert */  { type: "json" }

```
