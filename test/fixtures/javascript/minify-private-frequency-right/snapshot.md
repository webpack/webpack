## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[13,42|14,42]="zzzzzzzzzzzzzzzzzzzzzzzzzzzz" =[43,44] num[45,46] ;[46,47] name[49,53] ([53,54] )[54,55] {[56,57] const[60,65] name[66,71] =[72,73] this[74,78] .[78,79] privateId[79,108|80,108]="zzzzzzzzzzzzzzzzzzzzzzzzzzzz" ;[108,109] return[112,118] name[119,124] ;[124,125] }[127,128] }[129,130] name[131,138] .[138,139] name[139,142] ([142,143] new[143,146] name[147,150] ([150,151] )[151,152] .[152,153] name[153,157] ([157,158] )[158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: ClassDeclaration[0,130]
    id: Identifier[6,9] name="Box"
    body: ClassBody[10,130]
      body[0]: PropertyDefinition[13,47]
        key: PrivateIdentifier[13,42] name="zzzzzzzzzzzzzzzzzzzzzzzzzzzz"
        value: Literal[45,46] value=7 raw="7"
      body[1]: MethodDefinition[49,128] kind="method"
        key: Identifier[49,53] name="read"
        value: FunctionExpression[53,128]
          body: BlockStatement[56,128]
            body[0]: VariableDeclaration[60,109] kind="const"
              declarations: VariableDeclarator[66,108]
                id: Identifier[66,71] name="value"
                init: MemberExpression[74,108]
                  object: ThisExpression[74,78]
                  property: PrivateIdentifier[79,108] name="zzzzzzzzzzzzzzzzzzzzzzzzzzzz"
            body[1]: ReturnStatement[112,125]
              argument: Identifier[119,124] name="value"
  body[1]: ExpressionStatement[131,161]
    expression: CallExpression[131,160]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments: CallExpression[143,159]
        callee: MemberExpression[143,157]
          object: NewExpression[143,152]
            callee: Identifier[147,150] name="Box"
          property: Identifier[153,157] name="read"
```

## prints {"mode":"beautify"}: code

```
class Box {
  #zzzzzzzzzzzzzzzzzzzzzzzzzzzz=7;
  read() {
    const value = this.#zzzzzzzzzzzzzzzzzzzzzzzzzzzz;
    return value;
  }
}
console.log((new Box()).read());
```

## prints {"mode":"minify"}: code

```
class Box{#zzzzzzzzzzzzzzzzzzzzzzzzzzzz=7;read(){const value=this.#zzzzzzzzzzzzzzzzzzzzzzzzzzzz;return value}}console.log((new Box).read());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2022}: code

```
class Box{#o=7;read(){return this.#o}}console.log((new Box).read());
```

## prints {"mode":"copy"}: code

```
class Box {
	#zzzzzzzzzzzzzzzzzzzzzzzzzzzz = 7;
	read() {
		const value = this.#zzzzzzzzzzzzzzzzzzzzzzzzzzzz;
		return value;
	}
}
console.log(new Box().read());

```
