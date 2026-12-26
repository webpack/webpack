## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] string[13,18|14,17]="bar" =[19,20] string[21,26|22,25]="bar" ;[26,27] name[29,35] string[36,41|37,40]="zzz" =[42,43] string[44,49|45,48]="zzz" ;[49,50] name[52,60] ([60,61] )[61,62] {[63,64] return[65,71] this[72,76] .[76,77] name[77,80] +/-[81,82] name[83,86] .[86,87] name[87,90] ;[90,91] }[92,93] }[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body: ClassDeclaration[0,95]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,95]
      body[0]: PropertyDefinition[13,27]
        key: Literal[13,18] value="bar" raw="\"bar\""
        value: Literal[21,26] value="bar" raw="\"bar\""
      body[1]: PropertyDefinition[29,50] static
        key: Literal[36,41] value="zzz" raw="\"zzz\""
        value: Literal[44,49] value="zzz" raw="\"zzz\""
      body[2]: MethodDefinition[52,93] kind="method"
        key: Identifier[52,60] name="toString"
        value: FunctionExpression[60,93]
          body: BlockStatement[63,93]
            body: ReturnStatement[65,91]
              argument: BinaryExpression[72,90] operator="+"
                left: MemberExpression[72,80]
                  object: ThisExpression[72,76]
                  property: Identifier[77,80] name="bar"
                right: MemberExpression[83,90]
                  object: Identifier[83,86] name="Foo"
                  property: Identifier[87,90] name="zzz"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  bar="bar";
  static zzz="zzz";
  toString() {
    return this.bar + Foo.zzz;
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{bar="bar";static zzz="zzz";toString(){return this.bar+Foo.zzz}}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
class Foo{bar=`bar`;static zzz=`zzz`;toString(){return this.bar+Foo.zzz}}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false,"format":{"keepQuotedProps":true}}: code

```
class Foo{"bar"="bar";static"zzz"="zzz";toString(){return this.bar+Foo.zzz}}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false,"format":{"quoteKeys":true}}: code

```
class Foo{"bar"="bar";static"zzz"="zzz";"toString"(){return this.bar+Foo.zzz}}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false,"format":{"quoteStyle":1}}: code

```
class Foo{bar='bar';static zzz='zzz';toString(){return this.bar+Foo.zzz}}
```

## prints {"mode":"copy"}: code

```
class Foo {
	"bar" = "bar";
	static "zzz" = "zzz";
	toString() { return this.bar + Foo.zzz; }
}

```
