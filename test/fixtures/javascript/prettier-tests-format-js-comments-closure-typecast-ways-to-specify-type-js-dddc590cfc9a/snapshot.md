## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] comment[20,41|22,39|20,22]/* ([42,43] name[43,46] )[46,47] ;[47,48] const[49,54] name[55,67] =[68,69] comment[70,90|72,88|70,72]/* ([91,92] name[92,95] )[95,96] ;[96,97] const[98,103] name[104,116] =[117,118] comment[119,139|121,137|119,121]/* ([140,141] name[141,144] )[144,145] ;[145,146] const[147,152] name[153,166] =[167,168] comment[169,188|171,186|169,171]/* ([189,190] name[190,193] )[193,194] ;[194,195] const[196,201] name[202,210] =[211,212] comment[213,232|215,230|213,215]/* ([233,234] name[234,237] )[237,238] ;[238,239] const[240,245] name[246,252] =[253,254] comment[255,285|257,283|255,257]/* ([286,287] name[287,290] )[290,291] ;[291,292] comment[294,370|296,370|294,296]// const[371,376] name[377,379] =[380,381] comment[382,397|384,395|382,384]/* ([398,399] name[399,404] )[404,405] ;[405,406] const[407,412] name[413,415] =[416,417] comment[418,434|420,432|418,420]/* ([435,436] name[436,441] )[441,442] ;[442,443] const[444,449] name[450,452] =[453,454] comment[455,469|457,467|455,457]/* ([470,471] name[471,476] )[476,477] ;[477,478] const[479,484] name[485,487] =[488,489] comment[490,504|492,502|490,492]/* ([505,506] name[506,511] )[511,512] ;[512,513] const[514,519] name[520,522] =[523,524] comment[525,541|527,539|525,527]/* ([542,543] name[543,548] )[548,549] ;[549,550] end=551
```

## parses: tree

```
Program[0,551] sourceType="module"
  body[0]: VariableDeclaration[0,48] kind="const"
    declarations: VariableDeclarator[6,47]
      id: Identifier[6,17] name="curlyBraces"
      init: Identifier[43,46] name="foo"
  body[1]: VariableDeclaration[49,97] kind="const"
    declarations: VariableDeclarator[55,96]
      id: Identifier[55,67] name="curlyBraces2"
      init: Identifier[92,95] name="foo"
  body[2]: VariableDeclaration[98,146] kind="const"
    declarations: VariableDeclarator[104,145]
      id: Identifier[104,116] name="noWhitespace"
      init: Identifier[141,144] name="foo"
  body[3]: VariableDeclaration[147,195] kind="const"
    declarations: VariableDeclarator[153,194]
      id: Identifier[153,166] name="noWhitespace2"
      init: Identifier[190,193] name="foo"
  body[4]: VariableDeclaration[196,239] kind="const"
    declarations: VariableDeclarator[202,238]
      id: Identifier[202,210] name="noBraces"
      init: Identifier[234,237] name="foo"
  body[5]: VariableDeclaration[240,292] kind="const"
    declarations: VariableDeclarator[246,291]
      id: Identifier[246,252] name="parens"
      init: Identifier[287,290] name="foo"
  body[6]: VariableDeclaration[371,406] kind="const"
    declarations: VariableDeclarator[377,405]
      id: Identifier[377,379] name="v1"
      init: Identifier[399,404] name="value"
  body[7]: VariableDeclaration[407,443] kind="const"
    declarations: VariableDeclarator[413,442]
      id: Identifier[413,415] name="v2"
      init: Identifier[436,441] name="value"
  body[8]: VariableDeclaration[444,478] kind="const"
    declarations: VariableDeclarator[450,477]
      id: Identifier[450,452] name="v3"
      init: Identifier[471,476] name="value"
  body[9]: VariableDeclaration[479,513] kind="const"
    declarations: VariableDeclarator[485,512]
      id: Identifier[485,487] name="v4"
      init: Identifier[506,511] name="value"
  body[10]: VariableDeclaration[514,550] kind="const"
    declarations: VariableDeclarator[520,549]
      id: Identifier[520,522] name="v5"
      init: Identifier[543,548] name="value"
```

## prints {"mode":"beautify"}: code

```
const curlyBraces = foo;
const curlyBraces2 = foo;
const noWhitespace = foo;
const noWhitespace2 = foo;
const noBraces = foo;
const parens = foo;
const v1 = value;
const v2 = value;
const v3 = value;
const v4 = value;
const v5 = value;
```

## prints {"mode":"minify"}: code

```
const curlyBraces=foo;const curlyBraces2=foo;const noWhitespace=foo;const noWhitespace2=foo;const noBraces=foo;const parens=foo;const v1=value;const v2=value;const v3=value;const v4=value;const v5=value;
```

## prints {"mode":"copy"}: code

```
const curlyBraces = /** @type {string} */ (foo);
const curlyBraces2 = /**@type {string} */ (foo);
const noWhitespace = /** @type{string} */ (foo);
const noWhitespace2 = /**@type{string} */ (foo);
const noBraces = /** @type string */ (foo);
const parens = /** @type (string | number) */ (foo);

// Prettier just searches for "@type" and doesn't check the syntax of types.
const v1 = /** @type {} */ (value);
const v2 = /** @type {}} */ (value);
const v3 = /** @type } */ (value);
const v4 = /** @type { */ (value);
const v5 = /** @type {{} */ (value);

```
