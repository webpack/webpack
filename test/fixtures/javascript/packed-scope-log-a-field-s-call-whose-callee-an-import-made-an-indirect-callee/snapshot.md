## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] export[25,31] class[32,37] name[38,39] {[40,41] name[43,49] name[50,51] =[52,53] name[54,55] .[55,56] name[56,57] +/-[58,59] num[60,61] ;[61,62] }[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: ExportNamedDeclaration[25,64]
    declaration: ClassDeclaration[32,64]
      id: Identifier[38,39] name="C"
      body: ClassBody[40,64]
        body: PropertyDefinition[43,62] static
          key: Identifier[50,51] name="n"
          value: BinaryExpression[54,61] operator="+"
            left: MemberExpression[54,57]
              object: Identifier[54,55] name="a"
              property: Identifier[56,57] name="b"
            right: Literal[60,61] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
export class C {
  static n=a.b + 1;
}
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";export class C{static n=a.b+1}
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
export class C {
	static n = a.b + 1;
}

```
