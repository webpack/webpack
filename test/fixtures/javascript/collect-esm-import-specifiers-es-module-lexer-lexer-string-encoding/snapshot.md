## tokenizes: tokens

```
import[7,13] string[14,33|15,32]="./abc.js" ;[33,34] import[41,47] string[48,64|49,63]="./𠈄.js" ;[64,65] import[72,78] ([78,79] string[79,95|80,94]="./𠈄.js" )[95,96] ;[96,97] import[104,110] ([110,111] string[111,127|112,126]="./𠈄.js" +/-[128,129] name[130,133] )[133,134] ;[134,135] import[142,148] ([148,149] string[149,165|150,164]="./𠈄.js" )[166,167] ;[167,168] import[175,181] ([181,182] string[182,198|183,197]="./𠈄.js" ([199,200] )[200,201] )[201,202] ;[202,203] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: ImportDeclaration[7,34]
    source: Literal[14,33] value="./abc.js" raw="'./\\x61\\x62\\x63.js'"
  body[1]: ImportDeclaration[41,65]
    source: Literal[48,64] value="./𠈄.js" raw="'./\\u{20204}.js'"
  body[2]: ExpressionStatement[72,97]
    expression: ImportExpression[72,96]
      source: Literal[79,95] value="./𠈄.js" raw="'./\\u{20204}.js'"
  body[3]: ExpressionStatement[104,135]
    expression: ImportExpression[104,134]
      source: BinaryExpression[111,133] operator="+"
        left: Literal[111,127] value="./𠈄.js" raw="'./\\u{20204}.js'"
        right: Identifier[130,133] name="dyn"
  body[4]: ExpressionStatement[142,168]
    expression: ImportExpression[142,167]
      source: Literal[149,165] value="./𠈄.js" raw="'./\\u{20204}.js'"
  body[5]: ExpressionStatement[175,203]
    expression: ImportExpression[175,202]
      source: CallExpression[182,201]
        callee: Literal[182,198] value="./𠈄.js" raw="'./\\u{20204}.js'"
```

## prints {"mode":"beautify"}: code

```
import "./abc.js";
import "./𠈄.js";
import("./𠈄.js");
import("./𠈄.js" + dyn);
import("./𠈄.js");
import("./𠈄.js"());
```

## prints {"mode":"minify"}: code

```
import"./abc.js";import"./𠈄.js";import("./𠈄.js");import("./𠈄.js"+dyn);import("./𠈄.js");import("./𠈄.js"());
```

## prints {"mode":"copy"}: code

```

      import './\x61\x62\x63.js';
      import './\u{20204}.js';
      import('./\u{20204}.js');
      import('./\u{20204}.js' + dyn);
      import('./\u{20204}.js' );
      import('./\u{20204}.js' ());
    
```
