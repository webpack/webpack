## tokenizes: tokens

```
import[7,13] name[14,15] name[16,20] string[21,24|22,23]="a" with[25,29] {[30,31] string[32,44|33,43]="quoted-key" :[44,45] string[46,53|47,52]="value" }[54,55] import[62,68] name[69,70] name[71,75] string[76,79|77,78]="b" with[80,84] {[85,86] string[87,102|88,101]="single-quoted" :[102,103] string[104,111|105,110]="value" }[112,113] import[120,126] name[127,128] name[129,133] string[134,137|135,136]="c" with[138,142] {[143,144] string[145,165|146,164]="key-with-\"quote\"" :[165,166] string[167,189|168,188]="value-with-\"quote\"" }[190,191] import[198,204] name[205,206] name[207,211] string[212,215|213,214]="d" with[216,220] {[221,222] string[223,244|224,243]="key\nwith\nnewlines" :[244,245] string[246,265|247,264]="value\twith\ttabs" }[266,267] import[274,280] name[281,282] name[283,287] string[288,291|289,290]="e" with[292,296] {[297,298] string[299,314|300,313]="unicodeA" :[314,315] string[316,328|317,327]="testB" }[329,330] import[337,343] name[344,345] name[346,350] string[351,354|352,353]="f" with[355,359] {[360,361] name[362,366] :[366,367] string[368,384|369,383]="val\\backslash" }[385,386] end=391
```

## parses: tree

```
Program[0,391] sourceType="module"
  body[0]: ImportDeclaration[7,55]
    specifiers: ImportDefaultSpecifier[14,15]
      local: Identifier[14,15] name="a"
    source: Literal[21,24] value="a" raw="'a'"
    attributes: ImportAttribute[32,53]
      key: Literal[32,44] value="quoted-key" raw="\"quoted-key\""
      value: Literal[46,53] value="value" raw="\"value\""
  body[1]: ImportDeclaration[62,113]
    specifiers: ImportDefaultSpecifier[69,70]
      local: Identifier[69,70] name="b"
    source: Literal[76,79] value="b" raw="'b'"
    attributes: ImportAttribute[87,111]
      key: Literal[87,102] value="single-quoted" raw="'single-quoted'"
      value: Literal[104,111] value="value" raw="\"value\""
  body[2]: ImportDeclaration[120,191]
    specifiers: ImportDefaultSpecifier[127,128]
      local: Identifier[127,128] name="c"
    source: Literal[134,137] value="c" raw="'c'"
    attributes: ImportAttribute[145,189]
      key: Literal[145,165] value="key-with-\"quote\"" raw="\"key-with-\\\"quote\\\"\""
      value: Literal[167,189] value="value-with-\"quote\"" raw="\"value-with-\\\"quote\\\"\""
  body[3]: ImportDeclaration[198,267]
    specifiers: ImportDefaultSpecifier[205,206]
      local: Identifier[205,206] name="d"
    source: Literal[212,215] value="d" raw="'d'"
    attributes: ImportAttribute[223,265]
      key: Literal[223,244] value="key\nwith\nnewlines" raw="\"key\\nwith\\nnewlines\""
      value: Literal[246,265] value="value\twith\ttabs" raw="\"value\\twith\\ttabs\""
  body[4]: ImportDeclaration[274,330]
    specifiers: ImportDefaultSpecifier[281,282]
      local: Identifier[281,282] name="e"
    source: Literal[288,291] value="e" raw="'e'"
    attributes: ImportAttribute[299,328]
      key: Literal[299,314] value="unicodeA" raw="\"unicode\\u0041\""
      value: Literal[316,328] value="testB" raw="\"test\\u0042\""
  body[5]: ImportDeclaration[337,386]
    specifiers: ImportDefaultSpecifier[344,345]
      local: Identifier[344,345] name="f"
    source: Literal[351,354] value="f" raw="'f'"
    attributes: ImportAttribute[362,384]
      key: Identifier[362,366] name="type"
      value: Literal[368,384] value="val\\backslash" raw="\"val\\\\backslash\""
```

## prints {"mode":"beautify"}: code

```
import a from "a" with { "quoted-key": "value" };
import b from "b" with { "single-quoted": "value" };
import c from "c" with { 'key-with-"quote"': 'value-with-"quote"' };
import d from "d" with { "key\nwith\nnewlines": "value\twith\ttabs" };
import e from "e" with { unicodeA: "testB" };
import f from "f" with { type: "val\\backslash" };
```

## prints {"mode":"minify"}: code

```
import a from"a"with{"quoted-key":"value"};import b from"b"with{"single-quoted":"value"};import c from"c"with{'key-with-"quote"':'value-with-"quote"'};import d from"d"with{"key\nwith\nnewlines":"value\twith\ttabs"};import e from"e"with{unicodeA:"testB"};import f from"f"with{type:"val\\backslash"};
```

## prints {"mode":"copy"}: code

```

      import a from 'a' with { "quoted-key": "value" }
      import b from 'b' with { 'single-quoted': "value" }
      import c from 'c' with { "key-with-\"quote\"": "value-with-\"quote\"" }
      import d from 'd' with { "key\nwith\nnewlines": "value\twith\ttabs" }
      import e from 'e' with { "unicode\u0041": "test\u0042" }
      import f from 'f' with { type: "val\\backslash" }
    
```
