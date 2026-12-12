## tokenizes: tokens

```
export[9,15] {[16,17] string[18,24|19,23]="~123" }[25,26] name[27,31] string[32,43|33,42]="./mod0.js" ;[43,44] export[53,59] {[60,61] string[62,69|63,68]="ab cd" }[70,71] name[72,76] string[77,88|78,87]="./mod1.js" ;[88,89] export[98,104] {[105,106] string[107,123|108,122]="not identifier" }[124,125] name[126,130] string[131,142|132,141]="./mod2.js" ;[142,143] export[152,158] {[159,160] string[161,177|162,176]="-notidentifier" }[178,179] name[180,184] string[185,196|186,195]="./mod3.js" ;[196,197] export[206,212] {[213,214] string[215,231|216,230]="%notidentifier" }[232,233] name[234,238] string[239,250|240,249]="./mod4.js" ;[250,251] export[260,266] {[267,268] string[269,285|270,284]="@notidentifier" }[286,287] name[288,292] string[293,304|294,303]="./mod5.js" ;[304,305] export[314,320] {[321,322] string[323,339|324,338]=" notidentifier" }[340,341] name[342,346] string[347,358|348,357]="./mod6.js" ;[358,359] export[368,374] {[375,376] string[377,393|378,392]="notidentifier " }[394,395] name[396,400] string[401,412|402,411]="./mod7.js" ;[412,413] export[422,428] {[429,430] string[431,448|432,447]=" notidentifier " }[449,450] name[451,455] string[456,467|457,466]="./mod8.js" ;[467,468] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body[0]: ExportNamedDeclaration[9,44]
    specifiers: ExportSpecifier[18,24]
      local: Literal[18,24] value="~123" raw="\"~123\""
      exported: Literal[18,24] value="~123" raw="\"~123\""
    source: Literal[32,43] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[53,89]
    specifiers: ExportSpecifier[62,69]
      local: Literal[62,69] value="ab cd" raw="\"ab cd\""
      exported: Literal[62,69] value="ab cd" raw="\"ab cd\""
    source: Literal[77,88] value="./mod1.js" raw="'./mod1.js'"
  body[2]: ExportNamedDeclaration[98,143]
    specifiers: ExportSpecifier[107,123]
      local: Literal[107,123] value="not identifier" raw="\"not identifier\""
      exported: Literal[107,123] value="not identifier" raw="\"not identifier\""
    source: Literal[131,142] value="./mod2.js" raw="'./mod2.js'"
  body[3]: ExportNamedDeclaration[152,197]
    specifiers: ExportSpecifier[161,177]
      local: Literal[161,177] value="-notidentifier" raw="\"-notidentifier\""
      exported: Literal[161,177] value="-notidentifier" raw="\"-notidentifier\""
    source: Literal[185,196] value="./mod3.js" raw="'./mod3.js'"
  body[4]: ExportNamedDeclaration[206,251]
    specifiers: ExportSpecifier[215,231]
      local: Literal[215,231] value="%notidentifier" raw="\"%notidentifier\""
      exported: Literal[215,231] value="%notidentifier" raw="\"%notidentifier\""
    source: Literal[239,250] value="./mod4.js" raw="'./mod4.js'"
  body[5]: ExportNamedDeclaration[260,305]
    specifiers: ExportSpecifier[269,285]
      local: Literal[269,285] value="@notidentifier" raw="\"@notidentifier\""
      exported: Literal[269,285] value="@notidentifier" raw="\"@notidentifier\""
    source: Literal[293,304] value="./mod5.js" raw="'./mod5.js'"
  body[6]: ExportNamedDeclaration[314,359]
    specifiers: ExportSpecifier[323,339]
      local: Literal[323,339] value=" notidentifier" raw="\" notidentifier\""
      exported: Literal[323,339] value=" notidentifier" raw="\" notidentifier\""
    source: Literal[347,358] value="./mod6.js" raw="'./mod6.js'"
  body[7]: ExportNamedDeclaration[368,413]
    specifiers: ExportSpecifier[377,393]
      local: Literal[377,393] value="notidentifier " raw="\"notidentifier \""
      exported: Literal[377,393] value="notidentifier " raw="\"notidentifier \""
    source: Literal[401,412] value="./mod7.js" raw="'./mod7.js'"
  body[8]: ExportNamedDeclaration[422,468]
    specifiers: ExportSpecifier[431,448]
      local: Literal[431,448] value=" notidentifier " raw="\" notidentifier \""
      exported: Literal[431,448] value=" notidentifier " raw="\" notidentifier \""
    source: Literal[456,467] value="./mod8.js" raw="'./mod8.js'"
```

## prints {"mode":"beautify"}: code

```
export { "~123" } from "./mod0.js";
export { "ab cd" } from "./mod1.js";
export { "not identifier" } from "./mod2.js";
export { "-notidentifier" } from "./mod3.js";
export { "%notidentifier" } from "./mod4.js";
export { "@notidentifier" } from "./mod5.js";
export { " notidentifier" } from "./mod6.js";
export { "notidentifier " } from "./mod7.js";
export { " notidentifier " } from "./mod8.js";
```

## prints {"mode":"minify"}: code

```
export{"~123"}from"./mod0.js";export{"ab cd"}from"./mod1.js";export{"not identifier"}from"./mod2.js";export{"-notidentifier"}from"./mod3.js";export{"%notidentifier"}from"./mod4.js";export{"@notidentifier"}from"./mod5.js";export{" notidentifier"}from"./mod6.js";export{"notidentifier "}from"./mod7.js";export{" notidentifier "}from"./mod8.js";
```

## prints {"mode":"copy"}: code

```

        export { "~123" } from './mod0.js';
        export { "ab cd" } from './mod1.js';
        export { "not identifier" } from './mod2.js';
        export { "-notidentifier" } from './mod3.js';
        export { "%notidentifier" } from './mod4.js';
        export { "@notidentifier" } from './mod5.js';
        export { " notidentifier" } from './mod6.js';
        export { "notidentifier " } from './mod7.js';
        export { " notidentifier " } from './mod8.js';
```
