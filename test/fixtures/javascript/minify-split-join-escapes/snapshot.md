## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] string[18,84|19,83]="<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}" ;[84,85] export[86,92] const[93,98] name[99,106] =[107,108] new[109,112] name[113,119] ([119,120] string[122,128|123,127]="^(\\" +/-[129,130] name[131,140] .[140,141] name[141,146] ([146,147] string[147,149|148,148]="" )[149,150] .[150,151] name[151,155] ([155,156] string[156,160|157,159]="\\" )[160,161] .[161,162] name[162,169] ([169,170] regexp[170,177|171,175|176,177]=/\\\$/g ,[177,178] string[179,182|180,181]="|" )[182,183] +/-[184,185] string[186,189|187,188]=")" )[190,191] ;[191,192] export[193,199] const[200,205] name[206,211] =[212,213] string[214,221|215,220]="a.b.c" .[221,222] name[222,227] ([227,228] string[228,230|229,229]="" )[230,231] .[231,232] name[232,236] ([236,237] string[237,241|238,240]="\\" )[241,242] ;[242,243] export[244,250] const[251,256] name[257,261] =[262,263] string[264,271|265,270]="a,b,c" .[271,272] name[272,277] ([277,278] string[278,281|279,280]="," )[281,282] .[282,283] name[283,287] ([287,288] string[288,291|289,290]="-" )[291,292] ;[292,293] end=294
```

## parses: tree

```
Program[0,294] sourceType="module"
  body[0]: VariableDeclaration[0,85] kind="const"
    declarations: VariableDeclarator[6,84]
      id: Identifier[6,15] name="operators"
      init: Literal[18,84] value="<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}" raw="\"<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}\""
  body[1]: ExportNamedDeclaration[86,192]
    declaration: VariableDeclaration[93,192] kind="const"
      declarations: VariableDeclarator[99,191]
        id: Identifier[99,106] name="pattern"
        init: NewExpression[109,191]
          callee: Identifier[113,119] name="RegExp"
          arguments: BinaryExpression[122,189] operator="+"
            left: BinaryExpression[122,183] operator="+"
              left: Literal[122,128] value="^(\\" raw="\"^(\\\\\""
              right: CallExpression[131,183]
                callee: MemberExpression[131,169]
                  object: CallExpression[131,161]
                    callee: MemberExpression[131,155]
                      object: CallExpression[131,150]
                        callee: MemberExpression[131,146]
                          object: Identifier[131,140] name="operators"
                          property: Identifier[141,146] name="split"
                        arguments: Literal[147,149] raw="\"\""
                      property: Identifier[151,155] name="join"
                    arguments: Literal[156,160] value="\\" raw="\"\\\\\""
                  property: Identifier[162,169] name="replace"
                arguments[0]: Literal[170,177] raw="/\\\\\\$/g"
                arguments[1]: Literal[179,182] value="|" raw="\"|\""
            right: Literal[186,189] value=")" raw="\")\""
  body[2]: ExportNamedDeclaration[193,243]
    declaration: VariableDeclaration[200,243] kind="const"
      declarations: VariableDeclarator[206,242]
        id: Identifier[206,211] name="short"
        init: CallExpression[214,242]
          callee: MemberExpression[214,236]
            object: CallExpression[214,231]
              callee: MemberExpression[214,227]
                object: Literal[214,221] value="a.b.c" raw="\"a.b.c\""
                property: Identifier[222,227] name="split"
              arguments: Literal[228,230] raw="\"\""
            property: Identifier[232,236] name="join"
          arguments: Literal[237,241] value="\\" raw="\"\\\\\""
  body[3]: ExportNamedDeclaration[244,293]
    declaration: VariableDeclaration[251,293] kind="const"
      declarations: VariableDeclarator[257,292]
        id: Identifier[257,261] name="list"
        init: CallExpression[264,292]
          callee: MemberExpression[264,287]
            object: CallExpression[264,282]
              callee: MemberExpression[264,277]
                object: Literal[264,271] value="a,b,c" raw="\"a,b,c\""
                property: Identifier[272,277] name="split"
              arguments: Literal[278,281] value="," raw="\",\""
            property: Identifier[283,287] name="join"
          arguments: Literal[288,291] value="-" raw="\"-\""
```

## prints {"mode":"beautify"}: code

```
const operators =
  "<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}";
export const pattern =
  new RegExp(
    "^(\\" + operators.split("").join("\\").replace(/\\\$/g, "|") + ")"
  );
export const short = "a.b.c".split("").join("\\");
export const list = "a,b,c".split(",").join("-");
```

## prints {"mode":"minify"}: code

```
const operators="<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}";export const pattern=new RegExp("^(\\"+operators.split("").join("\\").replace(/\\\$/g,"|")+")");export const short="a.b.c".split("").join("\\");export const list="a,b,c".split(",").join("-");
```

## prints {"mode":"minify","sourceType":"module","ecma":2020,"compress":{},"mangle":true}: code

```
export const pattern=RegExp(`^(\\`+`<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}`.split(``).join(`\\`).replace(/\\\$/g,`|`)+`)`);export const short=`a\\.\\b\\.\\c`;export const list=`a-b-c`;
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
export const pattern=RegExp("^(\\"+"<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}".split("").join("\\").replace(/\\\$/g,"|")+")");export const short="a\\.\\b\\.\\c";export const list="a-b-c";
```

## prints {"mode":"copy"}: code

```
const operators = "<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}";
export const pattern = new RegExp(
	"^(\\" + operators.split("").join("\\").replace(/\\\$/g, "|") + ")"
);
export const short = "a.b.c".split("").join("\\");
export const list = "a,b,c".split(",").join("-");

```
