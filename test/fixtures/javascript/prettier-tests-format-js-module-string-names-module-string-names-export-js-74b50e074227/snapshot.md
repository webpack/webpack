## tokenizes: tokens

```
export[0,6] {[7,8] name[9,14] name[15,17] string[18,26|19,25]="smile1" }[27,28] name[29,33] string[34,47|35,46]="./emojis.js" ;[47,48] export[49,55] {[56,57] string[58,65|59,64]="smile" name[66,68] name[69,75] }[76,77] name[78,82] string[83,96|84,95]="./emojis.js" ;[96,97] export[98,104] {[105,106] string[107,114|108,113]="smile" name[115,117] string[118,126|119,125]="smile3" }[127,128] name[129,133] string[134,147|135,146]="./emojis.js" ;[147,148] export[149,155] {[156,157] name[158,162] ,[162,163] name[164,167] name[168,170] string[171,177|172,176]="foo2" }[178,179] name[180,184] string[185,198|186,197]="./emojis.js" ;[198,199] export[200,206] {[207,208] string[209,222|210,221]="學而時習之，不亦說乎？" ,[222,223] string[224,233|225,232]="吾道一以貫之。" name[234,236] string[237,242|238,241]="忠恕。" }[243,244] name[245,249] string[250,261|251,260]="Confucius" ;[261,262] export[263,269] {[270,271] string[272,280|273,279]="smile4" }[281,282] name[283,287] string[288,301|289,300]="./emojis.js" ;[301,302] end=303
```

## parses: tree

```
Program[0,303] sourceType="module"
  body[0]: ExportNamedDeclaration[0,48]
    specifiers: ExportSpecifier[9,26]
      local: Identifier[9,14] name="smile"
      exported: Literal[18,26] value="smile1" raw="\"smile1\""
    source: Literal[34,47] value="./emojis.js" raw="\"./emojis.js\""
  body[1]: ExportNamedDeclaration[49,97]
    specifiers: ExportSpecifier[58,75]
      local: Literal[58,65] value="smile" raw="\"smile\""
      exported: Identifier[69,75] name="smile2"
    source: Literal[83,96] value="./emojis.js" raw="\"./emojis.js\""
  body[2]: ExportNamedDeclaration[98,148]
    specifiers: ExportSpecifier[107,126]
      local: Literal[107,114] value="smile" raw="\"smile\""
      exported: Literal[118,126] value="smile3" raw="\"smile3\""
    source: Literal[134,147] value="./emojis.js" raw="\"./emojis.js\""
  body[3]: ExportNamedDeclaration[149,199]
    specifiers[0]: ExportSpecifier[158,162]
      local: Identifier[158,162] name="foo1"
      exported: Identifier[158,162] name="foo1"
    specifiers[1]: ExportSpecifier[164,177]
      local: Identifier[164,167] name="bar"
      exported: Literal[171,177] value="foo2" raw="\"foo2\""
    source: Literal[185,198] value="./emojis.js" raw="\"./emojis.js\""
  body[4]: ExportNamedDeclaration[200,262]
    specifiers[0]: ExportSpecifier[209,222]
      local: Literal[209,222] value="學而時習之，不亦說乎？" raw="\"學而時習之，不亦說乎？\""
      exported: Literal[209,222] value="學而時習之，不亦說乎？" raw="\"學而時習之，不亦說乎？\""
    specifiers[1]: ExportSpecifier[224,242]
      local: Literal[224,233] value="吾道一以貫之。" raw="\"吾道一以貫之。\""
      exported: Literal[237,242] value="忠恕。" raw="\"忠恕。\""
    source: Literal[250,261] value="Confucius" raw="\"Confucius\""
  body[5]: ExportNamedDeclaration[263,302]
    specifiers: ExportSpecifier[272,280]
      local: Literal[272,280] value="smile4" raw="\"smile4\""
      exported: Literal[272,280] value="smile4" raw="\"smile4\""
    source: Literal[288,301] value="./emojis.js" raw="\"./emojis.js\""
```

## prints {"mode":"beautify"}: code

```
export { smile as "smile1" } from "./emojis.js";
export { "smile" as smile2 } from "./emojis.js";
export { "smile" as "smile3" } from "./emojis.js";
export { foo1, bar as "foo2" } from "./emojis.js";
export { "學而時習之，不亦說乎？", "吾道一以貫之。" as "忠恕。" } from "Confucius";
export { "smile4" } from "./emojis.js";
```

## prints {"mode":"minify"}: code

```
export{smile as"smile1"}from"./emojis.js";export{"smile"as smile2}from"./emojis.js";export{"smile"as"smile3"}from"./emojis.js";export{foo1,bar as"foo2"}from"./emojis.js";export{"學而時習之，不亦說乎？","吾道一以貫之。"as"忠恕。"}from"Confucius";export{"smile4"}from"./emojis.js";
```

## prints {"mode":"copy"}: code

```
export { smile as "smile1" } from "./emojis.js";
export { "smile" as smile2 } from "./emojis.js";
export { "smile" as "smile3" } from "./emojis.js";
export { foo1, bar as "foo2" } from "./emojis.js";
export { "學而時習之，不亦說乎？", "吾道一以貫之。" as "忠恕。" } from "Confucius";
export { "smile4" } from "./emojis.js";

```
