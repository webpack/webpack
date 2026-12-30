## blanks: code

```
class A {
	;       *generator() {}
	;       [computed] = 1;
	;       get [accessor]() {
		return 1;
	}
	;        [key] = 1;
	;       async method() {}
	;       static *staticGenerator() {}
	;       "quoted" = 1;
	;       1 = 1;
}

```

## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] ;[11,12] *[19,20] name[20,29] ([29,30] )[30,31] {[32,33] }[33,34] ;[36,37] [[44,45] name[45,53] ][53,54] =[55,56] num[57,58] ;[58,59] ;[61,62] name[69,72] [[73,74] name[74,82] ][82,83] ([83,84] )[84,85] {[86,87] return[90,96] num[97,98] ;[98,99] }[101,102] ;[104,105] [[113,114] name[114,117] ][117,118] =[119,120] num[121,122] ;[122,123] ;[125,126] name[133,138] name[139,145] ([145,146] )[146,147] {[148,149] }[149,150] ;[152,153] name[160,166] *[167,168] name[168,183] ([183,184] )[184,185] {[186,187] }[187,188] ;[190,191] string[198,206|199,205]="quoted" =[207,208] num[209,210] ;[210,211] ;[213,214] num[221,222] =[223,224] num[225,226] ;[226,227] }[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body: ClassDeclaration[0,229]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,229]
      body[0]: MethodDefinition[19,34] kind="method"
        key: Identifier[20,29] name="generator"
        value: FunctionExpression[29,34] generator
          body: BlockStatement[32,34]
      body[1]: PropertyDefinition[44,59] computed
        key: Identifier[45,53] name="computed"
        value: Literal[57,58] value=1 raw="1"
      body[2]: MethodDefinition[69,102] computed kind="get"
        key: Identifier[74,82] name="accessor"
        value: FunctionExpression[83,102]
          body: BlockStatement[86,102]
            body: ReturnStatement[90,99]
              argument: Literal[97,98] value=1 raw="1"
      body[3]: PropertyDefinition[113,123] computed
        key: Identifier[114,117] name="key"
        value: Literal[121,122] value=1 raw="1"
      body[4]: MethodDefinition[133,150] kind="method"
        key: Identifier[139,145] name="method"
        value: FunctionExpression[145,150] async
          body: BlockStatement[148,150]
      body[5]: MethodDefinition[160,188] static kind="method"
        key: Identifier[168,183] name="staticGenerator"
        value: FunctionExpression[183,188] generator
          body: BlockStatement[186,188]
      body[6]: PropertyDefinition[198,211]
        key: Literal[198,206] value="quoted" raw="\"quoted\""
        value: Literal[209,210] value=1 raw="1"
      body[7]: PropertyDefinition[221,227]
        key: Literal[221,222] value=1 raw="1"
        value: Literal[225,226] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A {
  * generator() {}
  [computed]=1;
  get [accessor]() {
    return 1;
  }
  [key]=1;
  async method() {}
  static * staticGenerator() {}
  quoted=1;
  1=1;
}
```

## prints {"mode":"minify"}: code

```
class A{*generator(){}[computed]=1;get[accessor](){return 1}[key]=1;async method(){}static*staticGenerator(){}quoted=1;1=1}
```

## prints {"mode":"copy"}: code

```
class A {
	;       *generator() {}
	;       [computed] = 1;
	;       get [accessor]() {
		return 1;
	}
	;        [key] = 1;
	;       async method() {}
	;       static *staticGenerator() {}
	;       "quoted" = 1;
	;       1 = 1;
}

```

## writes TypeScript's nodes: tree

```
Program[0,230] sourceType="module"
  body: ClassDeclaration[0,229]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,229]
      body[0]: MethodDefinition[11,34] kind="method" accessibility="private"
        key: Identifier[20,29] name="generator"
        value: FunctionExpression[29,34] generator
          body: BlockStatement[32,34]
      body[1]: PropertyDefinition[36,59] computed accessibility="private"
        key: Identifier[45,53] name="computed"
        value: Literal[57,58] value=1 raw="1"
      body[2]: MethodDefinition[61,102] computed kind="get" accessibility="private"
        key: Identifier[74,82] name="accessor"
        value: FunctionExpression[83,102]
          body: BlockStatement[86,102]
            body: ReturnStatement[90,99]
              argument: Literal[97,98] value=1 raw="1"
      body[3]: PropertyDefinition[104,123] computed readonly
        key: Identifier[114,117] name="key"
        value: Literal[121,122] value=1 raw="1"
      body[4]: MethodDefinition[125,150] kind="method" accessibility="private"
        key: Identifier[139,145] name="method"
        value: FunctionExpression[145,150] async
          body: BlockStatement[148,150]
      body[5]: MethodDefinition[152,188] static kind="method" accessibility="private"
        key: Identifier[168,183] name="staticGenerator"
        value: FunctionExpression[183,188] generator
          body: BlockStatement[186,188]
      body[6]: PropertyDefinition[190,211] accessibility="private"
        key: Literal[198,206] value="quoted" raw="\"quoted\""
        value: Literal[209,210] value=1 raw="1"
      body[7]: PropertyDefinition[213,227] accessibility="private"
        key: Literal[221,222] value=1 raw="1"
        value: Literal[225,226] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class A {
  private * generator() {}
  private [computed] = 1;
  private get [accessor]() {
    return 1;
  }
  readonly [key] = 1;
  private async method() {}
  private static * staticGenerator() {}
  private quoted = 1;
  private 1 = 1;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class A{private*generator(){}private[computed]=1;private get[accessor](){return 1}readonly[key]=1;private async method(){}private static*staticGenerator(){}private quoted=1;private 1=1}
```
