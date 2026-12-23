## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,17] name[18,24] ;[24,25] name[26,29] name[30,37] class[38,43] name[44,47] {[48,49] name[54,60] privateId[61,65|62,65]="foo" =[66,67] num[68,70] ;[70,71] name[76,82] privateId[83,85|84,85]="_" =[86,87] name[88,95] =[96,97] this[98,102] .[102,103] privateId[103,107|104,107]="foo" name[112,118] {[119,120] name[129,135] =[136,137] ([138,139] )[139,140] =>[141,143] this[144,148] .[148,149] privateId[149,153|150,153]="foo" ;[153,154] }[159,160] }[161,162] name[163,169] ([169,170] name[170,176] ([176,177] )[177,178] )[178,179] .[179,180] name[180,184] ([184,185] num[185,187] )[187,188] ;[188,189] name[190,196] ([196,197] name[197,204] ([204,205] )[205,206] )[206,207] .[207,208] name[208,212] ([212,213] num[213,215] )[215,216] ;[216,217] end=218
```

## parses: tree

```
Program[0,218] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,25] kind="let"
    declarations: VariableDeclarator[18,24]
      id: Identifier[18,24] name="getFoo"
  body[2]: VariableDeclaration[26,37] kind="let"
    declarations: VariableDeclarator[30,37]
      id: Identifier[30,37] name="getFoo2"
  body[3]: ClassDeclaration[38,162]
    id: Identifier[44,47] name="Foo"
    body: ClassBody[48,162]
      body[0]: PropertyDefinition[54,71] static
        key: PrivateIdentifier[61,65] name="foo"
        value: Literal[68,70] value=42 raw="42"
      body[1]: PropertyDefinition[76,107] static
        key: PrivateIdentifier[83,85] name="_"
        value: AssignmentExpression[88,107] operator="="
          left: Identifier[88,95] name="getFoo2"
          right: MemberExpression[98,107]
            object: ThisExpression[98,102]
            property: PrivateIdentifier[103,107] name="foo"
      body[2]: StaticBlock[112,160]
        body: ExpressionStatement[129,154]
          expression: AssignmentExpression[129,153] operator="="
            left: Identifier[129,135] name="getFoo"
            right: ArrowFunctionExpression[138,153] expression
              body: MemberExpression[144,153]
                object: ThisExpression[144,148]
                property: PrivateIdentifier[149,153] name="foo"
  body[4]: ExpressionStatement[163,189]
    expression: CallExpression[163,188]
      callee: MemberExpression[163,184]
        object: CallExpression[163,179]
          callee: Identifier[163,169] name="expect"
          arguments: CallExpression[170,178]
            callee: Identifier[170,176] name="getFoo"
        property: Identifier[180,184] name="toBe"
      arguments: Literal[185,187] value=42 raw="42"
  body[5]: ExpressionStatement[190,217]
    expression: CallExpression[190,216]
      callee: MemberExpression[190,212]
        object: CallExpression[190,207]
          callee: Identifier[190,196] name="expect"
          arguments: CallExpression[197,206]
            callee: Identifier[197,204] name="getFoo2"
        property: Identifier[208,212] name="toBe"
      arguments: Literal[213,215] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
"use strict";
let getFoo;
let getFoo2;
class Foo {
  static #foo=42;
  static #_=getFoo2 = this.#foo;
  static {
    getFoo = () => this.#foo;
  }
}
expect(getFoo()).toBe(42);
expect(getFoo2()).toBe(42);
```

## prints {"mode":"minify"}: code

```
"use strict";let getFoo;let getFoo2;class Foo{static#foo=42;static#_=getFoo2=this.#foo;static{getFoo=()=>this.#foo}}expect(getFoo()).toBe(42);expect(getFoo2()).toBe(42);
```

## prints {"compress":{"defaults":true,"unused":true,"toplevel":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
"use strict";let getFoo,getFoo2;class Foo{static#foo=42;static#_=getFoo2=this.#foo;static{getFoo=()=>this.#foo}}expect(getFoo()).toBe(42);expect(getFoo2()).toBe(42);
```

## prints {"mode":"copy"}: code

```
"use strict";
let getFoo;
let getFoo2
class Foo {
    static #foo = 42;
    static #_ = getFoo2 = this.#foo
    static {
        getFoo = () => this.#foo;
    }
}
expect(getFoo()).toBe(42);
expect(getFoo2()).toBe(42);

```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
"use strict";let getFoo,getFoo2;class Foo{static#foo=42;static#_=getFoo2=this.#foo;static{getFoo=()=>this.#foo}}expect(getFoo()).toBe(42);expect(getFoo2()).toBe(42);
```
