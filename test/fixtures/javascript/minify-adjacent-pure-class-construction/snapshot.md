## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,15|11,15]="used" =[16,17] num[18,19] ;[19,20] name[21,27] ([27,28] )[28,29] {[30,31] return[32,38] name[39,43] ([43,44] string[44,56|45,55]="this.#used" )[56,57] ;[57,58] }[59,60] }[61,62] new[63,66] name[67,68] ([68,69] )[69,70] ;[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ClassDeclaration[0,62]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,62]
      body[0]: PropertyDefinition[10,20]
        key: PrivateIdentifier[10,15] name="used"
        value: Literal[18,19] value=1 raw="1"
      body[1]: MethodDefinition[21,60] kind="method"
        key: Identifier[21,27] name="method"
        value: FunctionExpression[27,60]
          body: BlockStatement[30,60]
            body: ReturnStatement[32,58]
              argument: CallExpression[39,57]
                callee: Identifier[39,43] name="eval"
                arguments: Literal[44,56] value="this.#used" raw="'this.#used'"
  body[1]: ExpressionStatement[63,71]
    expression: NewExpression[63,70]
      callee: Identifier[67,68] name="C"
```

## prints {"mode":"beautify"}: code

```
class C {
  #used=1;
  method() {
    return eval("this.#used");
  }
}
new C();
```

## prints {"mode":"minify"}: code

```
class C{#used=1;method(){return eval("this.#used")}}new C;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
class C{#used=1;method(){return eval(`this.#used`)}}
```

## prints {"mode":"copy"}: code

```
class C { #used = 1; method() { return eval('this.#used'); } } new C();
```

## prints {"mode":"minify","compress":{"expression":true},"mangle":false,"module":false}: code

```
class C{#used=1;method(){return eval("this.#used")}}new C;
```
