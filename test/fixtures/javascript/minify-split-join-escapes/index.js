const operators = "<<=$>>=$++$--$+=$-=$*=$/=$%=$&=$^=$|=$<=$>=$==$!=$&&$||$?$:$(){}";
export const pattern = new RegExp(
	"^(\\" + operators.split("").join("\\").replace(/\\\$/g, "|") + ")"
);
export const short = "a.b.c".split("").join("\\");
export const list = "a,b,c".split(",").join("-");
