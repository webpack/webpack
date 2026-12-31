## blanks: code

```
function keys(a                 = "b", c                          = [])                 {
	return "f";
}
const arrow = ()                      => [];
let annotated                               = "a";
const asserted = b                  ;
class A {
	b           = c;
	d()                     {
		return g;
	}
}

```

## writes TypeScript's nodes: tree

```
Program[0,311] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,13] name="keys"
    params[0]: AssignmentPattern[14,37]
      left: Identifier[14,31] name="a"
        typeAnnotation: TSTypeAnnotation[15,31]
          typeAnnotation: TSTypeOperator[17,31] operator="keyof"
            typeAnnotation: TSTypeLiteral[23,31]
              members: TSPropertySignature[25,29]
                key: Identifier[25,26] name="b"
                typeAnnotation: TSTypeAnnotation[26,29]
                  typeAnnotation: TSLiteralType[28,29]
                    literal: Literal[28,29] value=1 raw="1"
      right: Literal[34,37] value="b" raw="\"b\""
    params[1]: AssignmentPattern[39,70]
      left: Identifier[39,65] name="c"
        typeAnnotation: TSTypeAnnotation[40,65]
          typeAnnotation: TSUnionType[42,65]
            types[0]: TSTypeReference[42,43]
              typeName: Identifier[42,43] name="d"
            types[1]: TSTypeOperator[46,65] operator="readonly"
              typeAnnotation: TSArrayType[55,65]
                elementType: TSTypeLiteral[55,63]
                  members: TSPropertySignature[57,61]
                    key: Identifier[57,58] name="e"
                    typeAnnotation: TSTypeAnnotation[58,61]
                      typeAnnotation: TSLiteralType[60,61]
                        literal: Literal[60,61] value=1 raw="1"
      right: ArrayExpression[68,70]
    returnType: TSTypeAnnotation[71,87]
      typeAnnotation: TSTypeOperator[73,87] operator="keyof"
        typeAnnotation: TSTypeLiteral[79,87]
          members: TSPropertySignature[81,85]
            key: Identifier[81,82] name="f"
            typeAnnotation: TSTypeAnnotation[82,85]
              typeAnnotation: TSLiteralType[84,85]
                literal: Literal[84,85] value=1 raw="1"
    body: BlockStatement[88,104]
      body: ReturnStatement[91,102]
        argument: Literal[98,101] value="f" raw="\"f\""
  body[1]: VariableDeclaration[105,149] kind="const"
    declarations: VariableDeclarator[111,148]
      id: Identifier[111,116] name="arrow"
      init: ArrowFunctionExpression[119,148] expression
        returnType: TSTypeAnnotation[121,142]
          typeAnnotation: TSTypeOperator[123,142] operator="readonly"
            typeAnnotation: TSArrayType[132,142]
              elementType: TSTypeLiteral[132,140]
                members: TSPropertySignature[134,138]
                  key: Identifier[134,135] name="a"
                  typeAnnotation: TSTypeAnnotation[135,138]
                    typeAnnotation: TSLiteralType[137,138]
                      literal: Literal[137,138] value=1 raw="1"
        body: ArrayExpression[146,148]
  body[2]: VariableDeclaration[150,200] kind="let"
    declarations: VariableDeclarator[154,199]
      id: Identifier[154,193] name="annotated"
        typeAnnotation: TSTypeAnnotation[163,193]
          typeAnnotation: TSTypeOperator[165,193] operator="keyof"
            typeAnnotation: TSTypeLiteral[185,193]
              members: TSPropertySignature[187,191]
                key: Identifier[187,188] name="a"
                typeAnnotation: TSTypeAnnotation[188,191]
                  typeAnnotation: TSLiteralType[190,191]
                    literal: Literal[190,191] value=1 raw="1"
      init: Literal[196,199] value="a" raw="\"a\""
  body[3]: VariableDeclaration[201,238] kind="const"
    declarations: VariableDeclarator[207,237]
      id: Identifier[207,215] name="asserted"
      init: TSAsExpression[218,237]
        expression: Identifier[218,219] name="b"
        typeAnnotation: TSTypeOperator[223,237] operator="keyof"
          typeAnnotation: TSTypeLiteral[229,237]
            members: TSPropertySignature[231,235]
              key: Identifier[231,232] name="a"
              typeAnnotation: TSTypeAnnotation[232,235]
                typeAnnotation: TSLiteralType[234,235]
                  literal: Literal[234,235] value=1 raw="1"
  body[4]: ClassDeclaration[239,310]
    id: Identifier[245,246] name="A"
    body: ClassBody[247,310]
      body[0]: PropertyDefinition[250,266]
        key: Identifier[250,251] name="b"
        typeAnnotation: TSTypeAnnotation[251,261]
          typeAnnotation: TSTypeOperator[253,261] operator="keyof"
            typeAnnotation: TSTypeLiteral[259,261]
        value: Identifier[264,265] name="c"
      body[1]: MethodDefinition[268,308] kind="method"
        key: Identifier[268,269] name="d"
        value: FunctionExpression[269,308]
          returnType: TSTypeAnnotation[271,291]
            typeAnnotation: TSIntersectionType[273,291]
              types[0]: TSTypeReference[273,274]
                typeName: Identifier[273,274] name="e"
              types[1]: TSTypeOperator[277,291] operator="keyof"
                typeAnnotation: TSTypeLiteral[283,291]
                  members: TSPropertySignature[285,289]
                    key: Identifier[285,286] name="f"
                    typeAnnotation: TSTypeAnnotation[286,289]
                      typeAnnotation: TSLiteralType[288,289]
                        literal: Literal[288,289] value=1 raw="1"
          body: BlockStatement[292,308]
            body: ReturnStatement[296,305]
              argument: Identifier[303,304] name="g"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function keys(a: keyof { b: 1 } = "b", c: d | readonly { e: 1 }[] = []): keyof {
  f: 1;
} {
  return "f";
}
const arrow = (): readonly { a: 1 }[] => [];
let annotated: keyof { a: 1 } = "a";
const asserted = b as keyof { a: 1 };
class A {
  b: keyof {} = c;
  d(): e & keyof { f: 1 } {
    return g;
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
function keys(a:keyof{b:1}="b",c:d|readonly{e:1}[]=[]):keyof{f:1}{return"f"}const arrow=():readonly{a:1}[]=>[];let annotated:keyof{a:1}="a";const asserted=b as keyof{a:1};class A{b:keyof{}=c;d():e&keyof{f:1}{return g}}
```

## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] =[32,33] string[34,37|35,36]="b" ,[37,38] name[39,40] =[66,67] [[68,69] ][69,70] )[70,71] {[88,89] return[91,97] string[98,101|99,100]="f" ;[101,102] }[103,104] const[105,110] name[111,116] =[117,118] ([119,120] )[120,121] =>[143,145] [[146,147] ][147,148] ;[148,149] name[150,153] name[154,163] =[194,195] string[196,199|197,198]="a" ;[199,200] const[201,206] name[207,215] =[216,217] name[218,219] ;[237,238] class[239,244] name[245,246] {[247,248] name[250,251] =[262,263] name[264,265] ;[265,266] name[268,269] ([269,270] )[270,271] {[292,293] return[296,302] name[303,304] ;[304,305] }[307,308] }[309,310] end=311
```

## parses: tree

```
Program[0,311] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,13] name="keys"
    params[0]: AssignmentPattern[14,37]
      left: Identifier[14,15] name="a"
      right: Literal[34,37] value="b" raw="\"b\""
    params[1]: AssignmentPattern[39,70]
      left: Identifier[39,40] name="c"
      right: ArrayExpression[68,70]
    body: BlockStatement[88,104]
      body: ReturnStatement[91,102]
        argument: Literal[98,101] value="f" raw="\"f\""
  body[1]: VariableDeclaration[105,149] kind="const"
    declarations: VariableDeclarator[111,148]
      id: Identifier[111,116] name="arrow"
      init: ArrowFunctionExpression[119,148] expression
        body: ArrayExpression[146,148]
  body[2]: VariableDeclaration[150,200] kind="let"
    declarations: VariableDeclarator[154,199]
      id: Identifier[154,163] name="annotated"
      init: Literal[196,199] value="a" raw="\"a\""
  body[3]: VariableDeclaration[201,238] kind="const"
    declarations: VariableDeclarator[207,219]
      id: Identifier[207,215] name="asserted"
      init: Identifier[218,219] name="b"
  body[4]: ClassDeclaration[239,310]
    id: Identifier[245,246] name="A"
    body: ClassBody[247,310]
      body[0]: PropertyDefinition[250,266]
        key: Identifier[250,251] name="b"
        value: Identifier[264,265] name="c"
      body[1]: MethodDefinition[268,308] kind="method"
        key: Identifier[268,269] name="d"
        value: FunctionExpression[269,308]
          body: BlockStatement[292,308]
            body: ReturnStatement[296,305]
              argument: Identifier[303,304] name="g"
```

## prints {"mode":"beautify"}: code

```
function keys(a = "b", c = []) {
  return "f";
}
const arrow = () => [];
let annotated = "a";
const asserted = b;
class A {
  b=c;
  d() {
    return g;
  }
}
```

## prints {"mode":"minify"}: code

```
function keys(a="b",c=[]){return"f"}const arrow=()=>[];let annotated="a";const asserted=b;class A{b=c;d(){return g}}
```

## prints {"mode":"copy"}: code

```
function keys(a                 = "b", c                          = [])                 {
	return "f";
}
const arrow = ()                      => [];
let annotated                               = "a";
const asserted = b                  ;
class A {
	b           = c;
	d()                     {
		return g;
	}
}

```
