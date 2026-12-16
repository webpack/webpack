## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] privateId[21,23|22,23]="x" =[24,25] num[26,27] ;[27,28] name[31,37] privateId[38,40|39,40]="m" =[41,42] function[43,51] ([51,52] )[52,53] {[54,55] }[55,56] ;[56,57] name[61,67] name[68,72] ([72,73] )[73,74] {[75,76] const[81,86] name[87,88] =[89,90] {[91,92] name[93,96] :[96,97] name[98,101] }[102,103] ;[103,104] return[109,115] [[116,117] name[124,125] ?.[125,127] name[127,130] .[130,131] privateId[131,133|132,133]="x" ,[133,134] name[141,142] ?.[142,144] name[144,147] .[147,148] privateId[148,150|149,150]="x" .[150,151] name[151,158] ,[158,159] name[166,167] ?.[167,169] name[169,172] .[172,173] privateId[173,175|174,175]="x" .[175,176] name[176,183] ([183,184] num[184,185] )[185,186] ,[186,187] name[194,195] ?.[195,197] name[197,200] .[200,201] privateId[201,203|202,203]="m" ([203,204] )[204,205] ,[205,206] ][211,212] ;[212,213] }[216,217] }[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body: ClassDeclaration[0,219]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,219]
      body[0]: PropertyDefinition[14,28] static
        key: PrivateIdentifier[21,23] name="x"
        value: Literal[26,27] value=1 raw="1"
      body[1]: PropertyDefinition[31,57] static
        key: PrivateIdentifier[38,40] name="m"
        value: FunctionExpression[43,56]
          body: BlockStatement[54,56]
      body[2]: MethodDefinition[61,217] static kind="method"
        key: Identifier[68,72] name="test"
        value: FunctionExpression[72,217]
          body: BlockStatement[75,217]
            body[0]: VariableDeclaration[81,104] kind="const"
              declarations: VariableDeclarator[87,103]
                id: Identifier[87,88] name="o"
                init: ObjectExpression[91,103]
                  properties: Property[93,101] kind="init"
                    key: Identifier[93,96] name="Foo"
                    value: Identifier[98,101] name="Foo"
            body[1]: ReturnStatement[109,213]
              argument: ArrayExpression[116,212]
                elements[0]: ChainExpression[124,133]
                  expression: MemberExpression[124,133]
                    object: MemberExpression[124,130] optional
                      object: Identifier[124,125] name="o"
                      property: Identifier[127,130] name="Foo"
                    property: PrivateIdentifier[131,133] name="x"
                elements[1]: ChainExpression[141,158]
                  expression: MemberExpression[141,158]
                    object: MemberExpression[141,150]
                      object: MemberExpression[141,147] optional
                        object: Identifier[141,142] name="o"
                        property: Identifier[144,147] name="Foo"
                      property: PrivateIdentifier[148,150] name="x"
                    property: Identifier[151,158] name="toFixed"
                elements[2]: ChainExpression[166,186]
                  expression: CallExpression[166,186]
                    callee: MemberExpression[166,183]
                      object: MemberExpression[166,175]
                        object: MemberExpression[166,172] optional
                          object: Identifier[166,167] name="o"
                          property: Identifier[169,172] name="Foo"
                        property: PrivateIdentifier[173,175] name="x"
                      property: Identifier[176,183] name="toFixed"
                    arguments: Literal[184,185] value=2 raw="2"
                elements[3]: ChainExpression[194,205]
                  expression: CallExpression[194,205]
                    callee: MemberExpression[194,203]
                      object: MemberExpression[194,200] optional
                        object: Identifier[194,195] name="o"
                        property: Identifier[197,200] name="Foo"
                      property: PrivateIdentifier[201,203] name="m"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static #x=1;
  static #m=function () {};
  static test() {
    const o = { Foo: Foo };
    return [o?.Foo.#x, o?.Foo.#x.toFixed, o?.Foo.#x.toFixed(2), o?.Foo.#m()];
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{static#x=1;static#m=function(){};static test(){const o={Foo:Foo};return[o?.Foo.#x,o?.Foo.#x.toFixed,o?.Foo.#x.toFixed(2),o?.Foo.#m()]}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static #x = 1;
  static #m = function() {};

  static test() {
    const o = { Foo: Foo };
    return [
      o?.Foo.#x,
      o?.Foo.#x.toFixed,
      o?.Foo.#x.toFixed(2),
      o?.Foo.#m(),
    ];
  }
}

```
