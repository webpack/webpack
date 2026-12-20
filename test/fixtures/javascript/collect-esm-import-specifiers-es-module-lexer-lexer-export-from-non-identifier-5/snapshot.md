## tokenizes: tokens

```
export[9,15] {[16,17] string[18,24|19,23]="~123" name[25,27] string[28,34|29,33]="~123" }[35,36] name[37,41] string[42,53|43,52]="./mod0.js" ;[53,54] export[63,69] {[70,71] string[72,79|73,78]="ab cd" name[80,82] string[83,90|84,89]="ab cd" }[91,92] name[93,97] string[98,109|99,108]="./mod1.js" ;[109,110] export[119,125] {[126,127] string[128,144|129,143]="not identifier" name[145,147] string[148,164|149,163]="not identifier" }[165,166] name[167,171] string[172,183|173,182]="./mod2.js" ;[183,184] export[193,199] {[200,201] string[202,218|203,217]="-notidentifier" name[219,221] string[222,238|223,237]="-notidentifier" }[239,240] name[241,245] string[246,257|247,256]="./mod3.js" ;[257,258] export[267,273] {[274,275] string[276,292|277,291]="%notidentifier" name[293,295] string[296,312|297,311]="%notidentifier" }[313,314] name[315,319] string[320,331|321,330]="./mod4.js" ;[331,332] export[341,347] {[348,349] string[350,366|351,365]="@notidentifier" name[367,369] string[370,386|371,385]="@notidentifier" }[387,388] name[389,393] string[394,405|395,404]="./mod5.js" ;[405,406] export[415,421] {[422,423] string[424,440|425,439]=" notidentifier" name[441,443] string[444,460|445,459]=" notidentifier" }[461,462] name[463,467] string[468,479|469,478]="./mod6.js" ;[479,480] export[489,495] {[496,497] string[498,514|499,513]="notidentifier " name[515,517] string[518,534|519,533]="notidentifier " }[535,536] name[537,541] string[542,553|543,552]="./mod7.js" ;[553,554] export[563,569] {[570,571] string[572,589|573,588]=" notidentifier " name[590,592] string[593,610|594,609]=" notidentifier " }[611,612] name[613,617] string[618,629|619,628]="./mod8.js" ;[629,630] end=630
```

## parses: tree

```
Program[0,630] sourceType="module"
  body[0]: ExportNamedDeclaration[9,54]
    specifiers: ExportSpecifier[18,34]
      local: Literal[18,24] value="~123" raw="\"~123\""
      exported: Literal[28,34] value="~123" raw="\"~123\""
    source: Literal[42,53] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[63,110]
    specifiers: ExportSpecifier[72,90]
      local: Literal[72,79] value="ab cd" raw="\"ab cd\""
      exported: Literal[83,90] value="ab cd" raw="\"ab cd\""
    source: Literal[98,109] value="./mod1.js" raw="'./mod1.js'"
  body[2]: ExportNamedDeclaration[119,184]
    specifiers: ExportSpecifier[128,164]
      local: Literal[128,144] value="not identifier" raw="\"not identifier\""
      exported: Literal[148,164] value="not identifier" raw="\"not identifier\""
    source: Literal[172,183] value="./mod2.js" raw="'./mod2.js'"
  body[3]: ExportNamedDeclaration[193,258]
    specifiers: ExportSpecifier[202,238]
      local: Literal[202,218] value="-notidentifier" raw="\"-notidentifier\""
      exported: Literal[222,238] value="-notidentifier" raw="\"-notidentifier\""
    source: Literal[246,257] value="./mod3.js" raw="'./mod3.js'"
  body[4]: ExportNamedDeclaration[267,332]
    specifiers: ExportSpecifier[276,312]
      local: Literal[276,292] value="%notidentifier" raw="\"%notidentifier\""
      exported: Literal[296,312] value="%notidentifier" raw="\"%notidentifier\""
    source: Literal[320,331] value="./mod4.js" raw="'./mod4.js'"
  body[5]: ExportNamedDeclaration[341,406]
    specifiers: ExportSpecifier[350,386]
      local: Literal[350,366] value="@notidentifier" raw="\"@notidentifier\""
      exported: Literal[370,386] value="@notidentifier" raw="\"@notidentifier\""
    source: Literal[394,405] value="./mod5.js" raw="'./mod5.js'"
  body[6]: ExportNamedDeclaration[415,480]
    specifiers: ExportSpecifier[424,460]
      local: Literal[424,440] value=" notidentifier" raw="\" notidentifier\""
      exported: Literal[444,460] value=" notidentifier" raw="\" notidentifier\""
    source: Literal[468,479] value="./mod6.js" raw="'./mod6.js'"
  body[7]: ExportNamedDeclaration[489,554]
    specifiers: ExportSpecifier[498,534]
      local: Literal[498,514] value="notidentifier " raw="\"notidentifier \""
      exported: Literal[518,534] value="notidentifier " raw="\"notidentifier \""
    source: Literal[542,553] value="./mod7.js" raw="'./mod7.js'"
  body[8]: ExportNamedDeclaration[563,630]
    specifiers: ExportSpecifier[572,610]
      local: Literal[572,589] value=" notidentifier " raw="\" notidentifier \""
      exported: Literal[593,610] value=" notidentifier " raw="\" notidentifier \""
    source: Literal[618,629] value="./mod8.js" raw="'./mod8.js'"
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

        export { "~123" as "~123" } from './mod0.js';
        export { "ab cd" as "ab cd" } from './mod1.js';
        export { "not identifier" as "not identifier" } from './mod2.js';
        export { "-notidentifier" as "-notidentifier" } from './mod3.js';
        export { "%notidentifier" as "%notidentifier" } from './mod4.js';
        export { "@notidentifier" as "@notidentifier" } from './mod5.js';
        export { " notidentifier" as " notidentifier" } from './mod6.js';
        export { "notidentifier " as "notidentifier " } from './mod7.js';
        export { " notidentifier " as " notidentifier " } from './mod8.js';
```
