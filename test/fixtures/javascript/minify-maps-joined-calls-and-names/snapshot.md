## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[15,23] name[24,30] ([30,31] name[31,47] ,[47,48] name[49,55] )[55,56] {[57,58] const[60,65] name[66,74] =[75,76] name[77,93] +/-[94,95] name[96,102] ;[102,103] name[105,112] .[112,113] name[113,116] ([116,117] name[117,125] )[125,126] ;[126,127] return[129,135] name[136,144] ;[144,145] }[146,147] name[149,156] .[156,157] name[157,160] ([160,161] name[161,167] ([167,168] num[168,169] ,[169,170] num[171,174] )[174,175] ,[175,176] name[177,183] ([183,184] num[184,186] ,[186,187] num[188,191] )[191,192] ,[192,193] name[194,200] ([200,201] num[201,203] ,[203,204] num[205,208] )[208,209] )[209,210] ;[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[15,147]
    id: Identifier[24,30] name="report"
    params[0]: Identifier[31,47] name="longOriginalName"
    params[1]: Identifier[49,55] name="offset"
    body: BlockStatement[57,147]
      body[0]: VariableDeclaration[60,103] kind="const"
        declarations: VariableDeclarator[66,102]
          id: Identifier[66,74] name="adjusted"
          init: BinaryExpression[77,102] operator="+"
            left: Identifier[77,93] name="longOriginalName"
            right: Identifier[96,102] name="offset"
      body[1]: ExpressionStatement[105,127]
        expression: CallExpression[105,126]
          callee: MemberExpression[105,116]
            object: Identifier[105,112] name="console"
            property: Identifier[113,116] name="log"
          arguments: Identifier[117,125] name="adjusted"
      body[2]: ReturnStatement[129,145]
        argument: Identifier[136,144] name="adjusted"
  body[2]: ExpressionStatement[149,211]
    expression: CallExpression[149,210]
      callee: MemberExpression[149,160]
        object: Identifier[149,156] name="console"
        property: Identifier[157,160] name="log"
      arguments[0]: CallExpression[161,175]
        callee: Identifier[161,167] name="report"
        arguments[0]: Literal[168,169] value=5 raw="5"
        arguments[1]: Literal[171,174] value=100 raw="100"
      arguments[1]: CallExpression[177,192]
        callee: Identifier[177,183] name="report"
        arguments[0]: Literal[184,186] value=15 raw="15"
        arguments[1]: Literal[188,191] value=200 raw="200"
      arguments[2]: CallExpression[194,209]
        callee: Identifier[194,200] name="report"
        arguments[0]: Literal[201,203] value=25 raw="25"
        arguments[1]: Literal[205,208] value=300 raw="300"
```

## prints {"mode":"beautify"}: code

```
"use strict";

function report(longOriginalName, offset) {
  const adjusted = longOriginalName + offset;
  console.log(adjusted);
  return adjusted;
}

console.log(report(5, 100), report(15, 200), report(25, 300));
```

## prints {"mode":"minify"}: code

```
"use strict";function report(longOriginalName,offset){const adjusted=longOriginalName+offset;console.log(adjusted);return adjusted}console.log(report(5,100),report(15,200),report(25,300));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
"use strict";function o(o,e){let t=o+e;return console.log(t),t}console.log(o(5,100),o(15,200),o(25,300));
```

## prints {"mode":"minify","print":"jsMinify","minimizer":{"sourceMap":"input.map"},"compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
"use strict";function o(o,e){let t=o+e;return console.log(t),t}console.log(o(5,100),o(15,200),o(25,300));
── map
{"version":3,"file":"index.js","sources":["index.js"],"sourcesContent":["\"use strict\";\n\nfunction report(longOriginalName, offset) {\n\tconst adjusted = longOriginalName + offset;\n\tconsole.log(adjusted);\n\treturn adjusted;\n}\n\nconsole.log(report(5, 100), report(15, 200), report(25, 300));\n"],"names":["report","longOriginalName","offset","adjusted","console"],"mappings":"AAAA,aAEA,SAASA,EAAOC,EAAkBC,GACjC,IAAMC,EAAWF,EAAmBC,EAEpC,OADAE,YAAYD,GACLA,EAGRC,YAAYJ,EAAO,EAAG,KAAMA,EAAO,GAAI,KAAMA,EAAO,GAAI"}
```

## prints {"mode":"copy"}: code

```
"use strict";

function report(longOriginalName, offset) {
	const adjusted = longOriginalName + offset;
	console.log(adjusted);
	return adjusted;
}

console.log(report(5, 100), report(15, 200), report(25, 300));

```
