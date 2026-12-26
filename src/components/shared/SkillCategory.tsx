import type { SkillCategory as SkillCategoryData } from '../../data/portfolio'
import { Badge } from '../ui/Badge'

type SkillCategoryProps = {
  category: SkillCategoryData
}

export function SkillCategory({ category }: SkillCategoryProps) {
  return (
    <article className="skill-category">
      <h3>{category.name}</h3>
      <div className="skill-category__skills">
        {category.skills.map((skill) => (
          <Badge key={skill}>{skill}</Badge>
        ))}
      </div>
    </article>
  )
}
