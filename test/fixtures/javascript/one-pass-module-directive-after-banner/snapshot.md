## tokenizes: tokens

```
comment[0,34|2,32|0,2]/* string[35,47|36,46]="use strict" ;[47,48] string[49,61|50,60]="use strict" ;[61,62] comment[63,139|65,139|63,65]// function[140,148] name[149,153] ([153,154] name[154,159] )[159,160] {[161,162] return[164,170] name[171,176] +/-[177,178] num[179,180] ;[180,181] }[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,200] ([200,201] num[201,202] )[202,203] )[203,204] ;[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: ExpressionStatement[35,48] directive="use strict"
    expression: Literal[35,47] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[49,62] directive="use strict"
    expression: Literal[49,61] value="use strict" raw="\"use strict\""
  body[2]: FunctionDeclaration[140,183]
    id: Identifier[149,153] name="read"
    params: Identifier[154,159] name="value"
    body: BlockStatement[161,183]
      body: ReturnStatement[164,181]
        argument: BinaryExpression[171,180] operator="+"
          left: Identifier[171,176] name="value"
          right: Literal[179,180] value=1 raw="1"
  body[3]: ExpressionStatement[184,205]
    expression: CallExpression[184,204]
      callee: MemberExpression[184,195]
        object: Identifier[184,191] name="console"
        property: Identifier[192,195] name="log"
      arguments: CallExpression[196,203]
        callee: Identifier[196,200] name="read"
        arguments: Literal[201,202] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
"use strict";
"use strict";
function read(value) {
  return value + 1;
}
console.log(read(1));
```

## prints {"mode":"minify"}: code

```
"use strict";"use strict";function read(value){return value+1}console.log(read(1));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
/*! A notice the minifier keeps */
console.log(2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true}: code

```
/*! A notice the minifier keeps */
console.log(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
/*! A notice the minifier keeps */
"use strict";function read(value){return value+1}console.log(read(1));
```

## prints {"mode":"copy"}: code

```
/*! A notice the minifier keeps */
"use strict";
"use strict";
// A module is strict already: its directives say nothing, the banner stays.
function read(value) {
	return value + 1;
}
console.log(read(1));

```
