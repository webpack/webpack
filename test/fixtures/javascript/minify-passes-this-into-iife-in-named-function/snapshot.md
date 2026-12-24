## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] function[10,18] name[19,22] ([22,23] )[23,24] {[25,26] ([28,29] function[29,37] ([38,39] name[39,47] ,[47,48] name[49,60] )[60,61] {[62,63] if[66,68] ([69,70] !/~[70,71] ([71,72] name[72,80] instanceof[81,91] name[92,103] )[103,104] )[104,105] {[106,107] throw[111,116] new[117,120] name[121,130] ([130,131] string[131,166|132,165]="Cannot call a class as a function" )[166,167] ;[167,168] }[171,172] }[174,175] )[175,176] ([176,177] this[177,181] ,[181,182] name[183,186] )[186,187] ;[187,188] }[189,190] ;[190,191] var[192,195] name[196,199] =[200,201] new[202,205] name[206,209] ([209,210] )[210,211] ;[211,212] name[213,220] .[220,221] name[221,224] ([224,225] name[225,228] instanceof[229,239] name[240,243] ,[243,244] name[245,248] .[248,249] name[249,253] ([253,254] name[254,257] )[257,258] ,[258,259] name[260,263] .[263,264] name[264,268] ([268,269] new[269,272] name[273,276] ([276,277] )[277,278] )[278,279] )[279,280] ;[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: VariableDeclaration[0,191] kind="var"
    declarations: VariableDeclarator[4,190]
      id: Identifier[4,7] name="Foo"
      init: FunctionExpression[10,190]
        id: Identifier[19,22] name="Foo"
        body: BlockStatement[25,190]
          body: ExpressionStatement[28,188]
            expression: CallExpression[28,187]
              callee: FunctionExpression[29,175]
                params[0]: Identifier[39,47] name="instance"
                params[1]: Identifier[49,60] name="Constructor"
                body: BlockStatement[62,175]
                  body: IfStatement[66,172]
                    test: UnaryExpression[70,104] prefix operator="!"
                      argument: BinaryExpression[72,103] operator="instanceof"
                        left: Identifier[72,80] name="instance"
                        right: Identifier[92,103] name="Constructor"
                    consequent: BlockStatement[106,172]
                      body: ThrowStatement[111,168]
                        argument: NewExpression[117,167]
                          callee: Identifier[121,130] name="TypeError"
                          arguments: Literal[131,166] value="Cannot call a class as a function" raw="\"Cannot call a class as a function\""
              arguments[0]: ThisExpression[177,181]
              arguments[1]: Identifier[183,186] name="Foo"
  body[1]: VariableDeclaration[192,212] kind="var"
    declarations: VariableDeclarator[196,211]
      id: Identifier[196,199] name="foo"
      init: NewExpression[202,211]
        callee: Identifier[206,209] name="Foo"
  body[2]: ExpressionStatement[213,281]
    expression: CallExpression[213,280]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments[0]: BinaryExpression[225,243] operator="instanceof"
        left: Identifier[225,228] name="foo"
        right: Identifier[240,243] name="Foo"
      arguments[1]: CallExpression[245,258]
        callee: MemberExpression[245,253]
          object: Identifier[245,248] name="Foo"
          property: Identifier[249,253] name="call"
        arguments: Identifier[254,257] name="foo"
      arguments[2]: CallExpression[260,279]
        callee: MemberExpression[260,268]
          object: Identifier[260,263] name="Foo"
          property: Identifier[264,268] name="call"
        arguments: NewExpression[269,278]
          callee: Identifier[273,276] name="Foo"
```

## prints {"mode":"beautify"}: code

```
var Foo = function Foo() {
  (
    function (instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
  )(this, Foo);
};
var foo = new Foo();
console.log(foo instanceof Foo, Foo.call(foo), Foo.call(new Foo()));
```

## prints {"mode":"minify"}: code

```
var Foo=function Foo(){(function(instance,Constructor){if(!(instance instanceof Constructor)){throw new TypeError("Cannot call a class as a function")}})(this,Foo)};var foo=new Foo;console.log(foo instanceof Foo,Foo.call(foo),Foo.call(new Foo));
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var Foo=function o(){if(!(this instanceof o))throw TypeError("Cannot call a class as a function")},foo=new Foo;console.log(foo instanceof Foo,Foo.call(foo),Foo.call(new Foo));
```

## prints {"mode":"copy"}: code

```
var Foo = function Foo() {
	(function (instance, Constructor) {
		if (!(instance instanceof Constructor)) {
			throw new TypeError("Cannot call a class as a function");
		}
	})(this, Foo);
};
var foo = new Foo();
console.log(foo instanceof Foo, Foo.call(foo), Foo.call(new Foo()));

```
