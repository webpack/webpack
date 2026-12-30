## tokenizes: tokens

```
import[0,6] name[7,29] name[30,34] string[35,75|36,74]="@babel/plugin-syntax-import-assertions" with[76,80] {[81,82] name[85,101] :[101,102] string[103,110|104,109]="false" ,[110,111] name[114,121] :[121,122] string[123,129|124,128]="true" ,[129,130] name[131,144] :[144,145] string[146,153|147,152]="false" }[154,155] ;[155,156] import[158,164] name[165,167] name[168,172] string[173,178|174,177]="foo" with[179,183] {[184,185] name[188,204] :[204,205] string[206,213|207,212]="false" ,[213,214] name[217,224] :[224,225] string[226,232|227,231]="true" ,[232,233] name[234,247] :[247,248] string[249,256|250,255]="false" }[257,258] ;[258,259] import[260,266] name[267,269] name[270,274] string[275,280|276,279]="foo" with[281,285] {[286,287] name[287,303] :[303,304] string[305,312|306,311]="false" ,[312,313] name[316,323] :[323,324] string[325,331|326,330]="true" ,[331,332] name[333,346] :[346,347] string[348,355|349,354]="false" }[356,357] ;[357,358] import[359,365] name[366,368] name[369,373] string[374,379|375,378]="foo" with[380,384] {[385,386] name[389,405] :[405,406] string[407,414|408,413]="false" ,[414,415] }[416,417] ;[417,418] import[419,425] name[426,428] name[429,433] string[434,439|435,438]="foo" with[440,444] {[445,446] name[447,463] :[463,464] string[465,472|466,471]="false" ,[472,473] }[474,475] ;[475,476] end=477
```

## parses: tree

```
Program[0,477] sourceType="module"
  body[0]: ImportDeclaration[0,156]
    specifiers: ImportDefaultSpecifier[7,29]
      local: Identifier[7,29] name="syntaxImportAssertions"
    source: Literal[35,75] value="@babel/plugin-syntax-import-assertions" raw="\"@babel/plugin-syntax-import-assertions\""
    attributes[0]: ImportAttribute[85,110]
      key: Identifier[85,101] name="BABEL_8_BREAKING"
      value: Literal[103,110] value="false" raw="\"false\""
    attributes[1]: ImportAttribute[114,129]
      key: Identifier[114,121] name="USE_ESM"
      value: Literal[123,129] value="true" raw="\"true\""
    attributes[2]: ImportAttribute[131,153]
      key: Identifier[131,144] name="IS_STANDALONE"
      value: Literal[146,153] value="false" raw="\"false\""
  body[1]: ImportDeclaration[158,259]
    specifiers: ImportDefaultSpecifier[165,167]
      local: Identifier[165,167] name="a1"
    source: Literal[173,178] value="foo" raw="\"foo\""
    attributes[0]: ImportAttribute[188,213]
      key: Identifier[188,204] name="BABEL_8_BREAKING"
      value: Literal[206,213] value="false" raw="\"false\""
    attributes[1]: ImportAttribute[217,232]
      key: Identifier[217,224] name="USE_ESM"
      value: Literal[226,232] value="true" raw="\"true\""
    attributes[2]: ImportAttribute[234,256]
      key: Identifier[234,247] name="IS_STANDALONE"
      value: Literal[249,256] value="false" raw="\"false\""
  body[2]: ImportDeclaration[260,358]
    specifiers: ImportDefaultSpecifier[267,269]
      local: Identifier[267,269] name="a2"
    source: Literal[275,280] value="foo" raw="\"foo\""
    attributes[0]: ImportAttribute[287,312]
      key: Identifier[287,303] name="BABEL_8_BREAKING"
      value: Literal[305,312] value="false" raw="\"false\""
    attributes[1]: ImportAttribute[316,331]
      key: Identifier[316,323] name="USE_ESM"
      value: Literal[325,331] value="true" raw="\"true\""
    attributes[2]: ImportAttribute[333,355]
      key: Identifier[333,346] name="IS_STANDALONE"
      value: Literal[348,355] value="false" raw="\"false\""
  body[3]: ImportDeclaration[359,418]
    specifiers: ImportDefaultSpecifier[366,368]
      local: Identifier[366,368] name="a3"
    source: Literal[374,379] value="foo" raw="\"foo\""
    attributes: ImportAttribute[389,414]
      key: Identifier[389,405] name="BABEL_8_BREAKING"
      value: Literal[407,414] value="false" raw="\"false\""
  body[4]: ImportDeclaration[419,476]
    specifiers: ImportDefaultSpecifier[426,428]
      local: Identifier[426,428] name="a4"
    source: Literal[434,439] value="foo" raw="\"foo\""
    attributes: ImportAttribute[447,472]
      key: Identifier[447,463] name="BABEL_8_BREAKING"
      value: Literal[465,472] value="false" raw="\"false\""
```

## prints {"mode":"beautify"}: code

```
import syntaxImportAssertions from "@babel/plugin-syntax-import-assertions" with {
  BABEL_8_BREAKING: "false",
  USE_ESM: "true",
  IS_STANDALONE: "false"
};

import a1 from "foo" with {
  BABEL_8_BREAKING: "false",
  USE_ESM: "true",
  IS_STANDALONE: "false"
};
import a2 from "foo" with {
  BABEL_8_BREAKING: "false",
  USE_ESM: "true",
  IS_STANDALONE: "false"
};
import a3 from "foo" with { BABEL_8_BREAKING: "false" };
import a4 from "foo" with { BABEL_8_BREAKING: "false" };
```

## prints {"mode":"minify"}: code

```
import syntaxImportAssertions from"@babel/plugin-syntax-import-assertions"with{BABEL_8_BREAKING:"false",USE_ESM:"true",IS_STANDALONE:"false"};import a1 from"foo"with{BABEL_8_BREAKING:"false",USE_ESM:"true",IS_STANDALONE:"false"};import a2 from"foo"with{BABEL_8_BREAKING:"false",USE_ESM:"true",IS_STANDALONE:"false"};import a3 from"foo"with{BABEL_8_BREAKING:"false"};import a4 from"foo"with{BABEL_8_BREAKING:"false"};
```

## prints {"mode":"copy"}: code

```
import syntaxImportAssertions from "@babel/plugin-syntax-import-assertions" with {
  BABEL_8_BREAKING: "false",
  USE_ESM: "true", IS_STANDALONE: "false" };

import a1 from "foo" with {
  BABEL_8_BREAKING: "false",
  USE_ESM: "true", IS_STANDALONE: "false" };
import a2 from "foo" with {BABEL_8_BREAKING: "false",
  USE_ESM: "true", IS_STANDALONE: "false" };
import a3 from "foo" with {
  BABEL_8_BREAKING: "false", };
import a4 from "foo" with { BABEL_8_BREAKING: "false", };

```
